import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Loader2 } from "lucide-react";
import { api, ApiError } from "../lib/api";
import { useDocumentMeta } from "../lib/useDocumentMeta";
import type { BlogPost as BlogPostType } from "../lib/types";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" });
}

export const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPostType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useDocumentMeta(
    post ? `${post.seo_title || post.title} | Annapurna Byte` : "Blog | Annapurna Byte",
    post?.seo_description || post?.excerpt || undefined
  );

  useEffect(() => {
    if (!slug) return;
    setIsLoading(true);
    setNotFound(false);
    api
      .get<BlogPostType>(`/api/blog/${slug}`)
      .then(setPost)
      .catch((err) => {
        if (err instanceof ApiError && err.status === 404) setNotFound(true);
      })
      .finally(() => setIsLoading(false));
  }, [slug]);

  if (isLoading) {
    return (
      <div className="pt-40 pb-32 min-h-screen flex justify-center bg-white dark:bg-[#0B1121]">
        <Loader2 className="animate-spin text-neutral-400" size={28} />
      </div>
    );
  }

  if (notFound || !post) {
    return (
      <div className="pt-40 pb-32 min-h-screen flex flex-col items-center justify-center bg-white dark:bg-[#0B1121] text-center px-6">
        <h1 className="font-heading font-extrabold text-4xl text-neutral-900 dark:text-white mb-4">
          Post not found
        </h1>
        <p className="text-neutral-500 mb-8">This post may have been moved or unpublished.</p>
        <Link to="/blog" className="text-himalaya-accent dark:text-[#4285F4] font-bold inline-flex items-center gap-2">
          <ArrowLeft size={16} /> Back to blog
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-40 pb-32 min-h-screen bg-white dark:bg-[#0B1121]">
      <article className="container mx-auto px-6 md:px-12 max-w-3xl">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-bold text-neutral-500 hover:text-neutral-900 dark:hover:text-white mb-10 transition-colors"
        >
          <ArrowLeft size={16} /> Back to blog
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          {post.published_at && (
            <span className="text-xs font-bold uppercase tracking-wider text-himalaya-accent dark:text-[#4285F4] mb-4 block">
              {formatDate(post.published_at)}
            </span>
          )}
          <h1 className="font-heading font-black text-4xl md:text-6xl text-neutral-900 dark:text-white mb-8 leading-tight tracking-tight">
            {post.title}
          </h1>
        </motion.div>

        {post.cover_image_url && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl overflow-hidden mb-12 border border-neutral-200/60 dark:border-white/10"
          >
            <img src={post.cover_image_url} alt={post.title} className="w-full h-auto" />
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="prose prose-neutral dark:prose-invert prose-lg max-w-none prose-headings:font-heading prose-a:text-himalaya-accent dark:prose-a:text-[#4285F4]"
          // Content is authored exclusively by logged-in admins (never
          // end users), so rendering it as HTML here is safe - there's
          // no path for a public visitor's input to reach this field.
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>
    </div>
  );
};
