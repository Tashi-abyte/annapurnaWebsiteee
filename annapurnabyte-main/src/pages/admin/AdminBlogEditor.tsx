import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Loader2, Save, ArrowLeft, AlertCircle } from "lucide-react";
import { AdminLayout } from "../../components/admin/AdminLayout";
import { api, ApiError } from "../../lib/api";
import type { BlogPost, BlogPostInput, PostStatus } from "../../lib/types";

const emptyForm: BlogPostInput = {
  title: "",
  excerpt: "",
  content: "",
  cover_image_url: "",
  seo_title: "",
  seo_description: "",
  status: "draft",
};

export const AdminBlogEditor: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEditing = Boolean(id);

  const [form, setForm] = useState<BlogPostInput>(emptyForm);
  const [isLoading, setIsLoading] = useState(isEditing);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEditing) return;
    api
      .get<BlogPost>(`/api/admin/blog/${id}`)
      .then((post) =>
        setForm({
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt || "",
          content: post.content,
          cover_image_url: post.cover_image_url || "",
          seo_title: post.seo_title || "",
          seo_description: post.seo_description || "",
          status: post.status,
        })
      )
      .catch(() => setError("Couldn't load this post."))
      .finally(() => setIsLoading(false));
  }, [id, isEditing]);

  const update = <K extends keyof BlogPostInput>(key: K, value: BlogPostInput[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const save = async (status: PostStatus) => {
    setError("");
    setIsSaving(true);
    const payload = { ...form, status };
    try {
      if (isEditing) {
        await api.put<BlogPost>(`/api/admin/blog/${id}`, payload);
      } else {
        await api.post<BlogPost>("/api/admin/blog", payload);
      }
      navigate("/admin/blog");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Couldn't save the post. Try again.");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-neutral-400" size={28} />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <button
        onClick={() => navigate("/admin/blog")}
        className="flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-white mb-6"
      >
        <ArrowLeft size={16} /> Back to posts
      </button>

      <h1 className="font-heading font-extrabold text-3xl text-neutral-900 dark:text-white mb-8">
        {isEditing ? "Edit Post" : "New Post"}
      </h1>

      {error && (
        <div className="flex items-start gap-2 text-red-500 text-sm bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-100 dark:border-red-900/50 mb-6">
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="space-y-6">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
            Title
          </label>
          <input
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            placeholder="How we built our website"
            className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-xl px-4 py-3 text-lg font-bold text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
            URL slug {!isEditing && "(auto-generated from title if left blank)"}
          </label>
          <input
            value={form.slug || ""}
            onChange={(e) => update("slug", e.target.value)}
            placeholder="how-we-built-our-website"
            className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-neutral-600 dark:text-neutral-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
            Excerpt <span className="text-neutral-400">(shown on the blog list page)</span>
          </label>
          <textarea
            value={form.excerpt}
            onChange={(e) => update("excerpt", e.target.value)}
            rows={2}
            placeholder="A short teaser, one or two sentences."
            className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm resize-none text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
            Cover image URL
          </label>
          <input
            value={form.cover_image_url}
            onChange={(e) => update("cover_image_url", e.target.value)}
            placeholder="https://..."
            className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
            Content <span className="text-neutral-400">(HTML)</span>
          </label>
          <textarea
            value={form.content}
            onChange={(e) => update("content", e.target.value)}
            rows={16}
            placeholder="<p>Write your post here...</p>"
            className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm font-mono text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="border-t border-neutral-200 dark:border-white/10 pt-6">
          <h3 className="text-sm font-bold text-neutral-900 dark:text-white mb-4">SEO (optional)</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
                SEO title <span className="text-neutral-400">(defaults to post title)</span>
              </label>
              <input
                value={form.seo_title}
                onChange={(e) => update("seo_title", e.target.value)}
                className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
                Meta description
              </label>
              <textarea
                value={form.seo_description}
                onChange={(e) => update("seo_description", e.target.value)}
                rows={2}
                className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm resize-none text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <button
            onClick={() => save("draft")}
            disabled={isSaving || !form.title || !form.content}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-100 dark:bg-white/5 text-neutral-900 dark:text-white font-bold uppercase tracking-wider text-xs hover:bg-neutral-200 dark:hover:bg-white/10 disabled:opacity-50 transition-colors"
          >
            {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            Save draft
          </button>
          <button
            onClick={() => save("published")}
            disabled={isSaving || !form.title || !form.content}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-bold uppercase tracking-wider text-xs hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 transition-transform"
          >
            {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            Publish
          </button>
        </div>
      </div>
    </AdminLayout>
  );
};
