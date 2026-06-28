import React, { useEffect, useState, useCallback } from "react";
import { Mail, Phone, Clock, Loader2, X, Send } from "lucide-react";
import { AdminLayout } from "../../components/admin/AdminLayout";
import { api } from "../../lib/api";
import type { Inquiry, InquiryStatus } from "../../lib/types";

const STATUS_LABELS: Record<InquiryStatus, string> = {
  new: "New",
  in_progress: "In Progress",
  replied: "Replied",
  closed: "Closed",
};

const STATUS_STYLES: Record<InquiryStatus, string> = {
  new: "bg-blue-100 text-blue-700 dark:bg-blue-400/10 dark:text-blue-400",
  in_progress: "bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-400",
  replied: "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-400",
  closed: "bg-neutral-100 text-neutral-500 dark:bg-white/5 dark:text-neutral-400",
};

const STATUS_FILTERS: (InquiryStatus | "all")[] = ["all", "new", "in_progress", "replied", "closed"];

function formatDate(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export const AdminInquiries: React.FC = () => {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [filter, setFilter] = useState<InquiryStatus | "all">("all");
  const [isLoading, setIsLoading] = useState(true);
  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [noteText, setNoteText] = useState("");
  const [isSavingNote, setIsSavingNote] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setIsLoading(true);
    setError("");
    try {
      const query = filter === "all" ? "" : `?status_filter=${filter}`;
      const data = await api.get<Inquiry[]>(`/api/admin/inquiries${query}`);
      setInquiries(data);
    } catch {
      setError("Couldn't load inquiries. Try refreshing.");
    } finally {
      setIsLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    load();
  }, [load]);

  const updateStatus = async (inquiry: Inquiry, status: InquiryStatus) => {
    const updated = await api.patch<Inquiry>(`/api/admin/inquiries/${inquiry.id}/status`, { status });
    setInquiries((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
    if (selected?.id === updated.id) setSelected(updated);
  };

  const addNote = async () => {
    if (!selected || !noteText.trim()) return;
    setIsSavingNote(true);
    try {
      const note = await api.post<Inquiry["notes"][number]>(
        `/api/admin/inquiries/${selected.id}/notes`,
        { note: noteText.trim() }
      );
      const updatedSelected = { ...selected, notes: [...selected.notes, note] };
      setSelected(updatedSelected);
      setInquiries((prev) => prev.map((i) => (i.id === updatedSelected.id ? updatedSelected : i)));
      setNoteText("");
    } finally {
      setIsSavingNote(false);
    }
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-heading font-extrabold text-3xl text-neutral-900 dark:text-white">
          Inquiries
        </h1>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {STATUS_FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
              filter === f
                ? "bg-neutral-900 dark:bg-white text-white dark:text-neutral-900"
                : "bg-neutral-100 dark:bg-white/5 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-white/10"
            }`}
          >
            {f === "all" ? "All" : STATUS_LABELS[f]}
          </button>
        ))}
      </div>

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-neutral-400" size={28} />
        </div>
      ) : inquiries.length === 0 ? (
        <p className="text-neutral-500 text-center py-20">No inquiries here yet.</p>
      ) : (
        <div className="space-y-3">
          {inquiries.map((inquiry) => (
            <button
              key={inquiry.id}
              onClick={() => setSelected(inquiry)}
              className="w-full text-left bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-white/10 rounded-2xl p-5 hover:border-neutral-300 dark:hover:border-white/20 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-neutral-900 dark:text-white truncate">
                      {inquiry.name}
                    </h3>
                    <span
                      className={`shrink-0 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full ${STATUS_STYLES[inquiry.status]}`}
                    >
                      {STATUS_LABELS[inquiry.status]}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-500 truncate mb-2">{inquiry.message}</p>
                  <div className="flex items-center gap-4 text-xs text-neutral-400">
                    <span className="flex items-center gap-1">
                      <Mail size={12} /> {inquiry.email}
                    </span>
                    {inquiry.service && <span>{inquiry.service}</span>}
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> {formatDate(inquiry.created_at)}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 flex items-stretch justify-end bg-black/40" onClick={() => setSelected(null)}>
          <div
            className="w-full max-w-md bg-white dark:bg-neutral-900 h-full overflow-y-auto p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading font-bold text-xl text-neutral-900 dark:text-white">
                Inquiry Detail
              </h2>
              <button onClick={() => setSelected(null)} className="text-neutral-400 hover:text-neutral-900 dark:hover:text-white">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">Name</span>
                <p className="text-neutral-900 dark:text-white">{selected.name}</p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">Email</span>
                <p className="text-neutral-900 dark:text-white">{selected.email}</p>
              </div>
              {selected.phone && (
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">Phone</span>
                  <p className="text-neutral-900 dark:text-white flex items-center gap-1">
                    <Phone size={14} /> {selected.phone}
                  </p>
                </div>
              )}
              {selected.service && (
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">Service</span>
                  <p className="text-neutral-900 dark:text-white">{selected.service}</p>
                </div>
              )}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">Message</span>
                <p className="text-neutral-700 dark:text-neutral-300 whitespace-pre-wrap">{selected.message}</p>
              </div>
            </div>

            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2 block">
                Status
              </span>
              <div className="flex gap-2 flex-wrap">
                {(Object.keys(STATUS_LABELS) as InquiryStatus[]).map((s) => (
                  <button
                    key={s}
                    onClick={() => updateStatus(selected, s)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                      selected.status === s
                        ? STATUS_STYLES[s]
                        : "bg-neutral-100 dark:bg-white/5 text-neutral-500 hover:bg-neutral-200 dark:hover:bg-white/10"
                    }`}
                  >
                    {STATUS_LABELS[s]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2 block">
                Internal Notes
              </span>
              <div className="space-y-2 mb-3 max-h-48 overflow-y-auto">
                {selected.notes.length === 0 ? (
                  <p className="text-sm text-neutral-400">No notes yet.</p>
                ) : (
                  selected.notes.map((note) => (
                    <div key={note.id} className="bg-neutral-50 dark:bg-white/5 rounded-lg p-3 text-sm">
                      <p className="text-neutral-700 dark:text-neutral-300">{note.note}</p>
                      <p className="text-xs text-neutral-400 mt-1">{formatDate(note.created_at)}</p>
                    </div>
                  ))
                )}
              </div>
              <div className="flex gap-2">
                <input
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addNote()}
                  placeholder="Add a note..."
                  className="flex-1 bg-neutral-100 dark:bg-white/5 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 text-neutral-900 dark:text-white"
                />
                <button
                  onClick={addNote}
                  disabled={isSavingNote || !noteText.trim()}
                  className="px-3 py-2 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 disabled:opacity-50"
                >
                  {isSavingNote ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
