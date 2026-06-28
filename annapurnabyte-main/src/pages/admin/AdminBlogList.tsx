import React, { useEffect, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Loader2, Pencil, Trash2, ExternalLink } from "lucide-react";
import { AdminLayout } from "../../components/admin/AdminLayout";
import { api } from "../../lib/api";
import type { BlogPost } from "../../lib/types";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export const AdminBlogList: React.FC = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await api.get<BlogPost[]>("/api/admin/blog");
      setPosts(data);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleDelete = async (post: BlogPost) => {
    if (!window.confirm(`Delete "${post.title}"? This can't be undone.`)) return;
    setDeletingId(post.id);
    try {
      await api.delete(`/api/admin/blog/${post.id}`);
      setPosts((prev) => prev.filter((p) => p.id !== post.id));
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-heading font-extrabold text-3xl text-neutral-900 dark:text-white">
          Blog Posts
        </h1>
        <button
          onClick={() => navigate("/admin/blog/new")}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-bold uppercase tracking-wider text-xs hover:scale-105 transition-transform"
        >
          <Plus size={16} /> New Post
        </button>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-neutral-400" size={28} />
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-neutral-500 mb-4">No blog posts yet.</p>
          <Link to="/admin/blog/new" className="text-himalaya-blue dark:text-blue-400 font-bold underline">
            Write your first one
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <div
              key={post.id}
              className="flex items-center justify-between gap-4 bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-white/10 rounded-2xl p-5"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-neutral-900 dark:text-white truncate">{post.title}</h3>
                  <span
                    className={`shrink-0 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full ${
                      post.status === "published"
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-400"
                        : "bg-neutral-100 text-neutral-500 dark:bg-white/5 dark:text-neutral-400"
                    }`}
                  >
                    {post.status}
                  </span>
                </div>
                <p className="text-xs text-neutral-400">
                  /{post.slug} &middot; {post.published_at ? `Published ${formatDate(post.published_at)}` : `Created ${formatDate(post.created_at)}`}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {post.status === "published" && (
                  <a
                    href={`/blog/${post.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/5"
                    title="View live"
                  >
                    <ExternalLink size={16} />
                  </a>
                )}
                <button
                  onClick={() => navigate(`/admin/blog/${post.id}/edit`)}
                  className="p-2 rounded-lg text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/5"
                  title="Edit"
                >
                  <Pencil size={16} />
                </button>
                <button
                  onClick={() => handleDelete(post)}
                  disabled={deletingId === post.id}
                  className="p-2 rounded-lg text-neutral-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
                  title="Delete"
                >
                  {deletingId === post.id ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
};
