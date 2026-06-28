import React, { useEffect, useState } from "react";
import { Download, Loader2, Mail, Phone, MapPin } from "lucide-react";
import { AdminLayout } from "../../components/admin/AdminLayout";
import { api, API_URL } from "../../lib/api";

interface JobApplication {
  id: number;
  job_title: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  experience_years: number;
  resume_original_filename: string;
  created_at: string;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export const AdminApplications: React.FC = () => {
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api
      .get<JobApplication[]>("/api/admin/careers/applications")
      .then(setApplications)
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <AdminLayout>
      <h1 className="font-heading font-extrabold text-3xl text-neutral-900 dark:text-white mb-8">
        Job Applications
      </h1>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-neutral-400" size={28} />
        </div>
      ) : applications.length === 0 ? (
        <p className="text-neutral-500 text-center py-20">No applications yet.</p>
      ) : (
        <div className="space-y-3">
          {applications.map((app) => (
            <div
              key={app.id}
              className="bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-white/10 rounded-2xl p-5"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <h3 className="font-bold text-neutral-900 dark:text-white">{app.name}</h3>
                  <p className="text-sm text-himalaya-blue dark:text-blue-400 font-medium">
                    {app.job_title} &middot; {app.experience_years} yrs experience
                  </p>
                </div>
                <a
                  href={`${API_URL}/api/admin/careers/applications/${app.id}/resume`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-neutral-100 dark:bg-white/5 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-white/10 shrink-0"
                >
                  <Download size={14} /> Resume
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-400">
                <span className="flex items-center gap-1">
                  <Mail size={12} /> {app.email}
                </span>
                <span className="flex items-center gap-1">
                  <Phone size={12} /> {app.phone}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin size={12} /> {app.address}
                </span>
                <span>{formatDate(app.created_at)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
};
