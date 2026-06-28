import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Loader2 } from "lucide-react";
import { api } from "../lib/api";
import { useDocumentMeta } from "../lib/useDocumentMeta";
import type { BlogPostListItem } from "../lib/types";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" });
}

export const Blog: React.FC = () => {
  const [posts, setPosts] = useState<BlogPostListItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  useDocumentMeta(
    "Blog | Annapurna Byte",
    "Insights, updates, and ideas from the Annapurna Byte team on software, design, and building digital products."
  );

  useEffect(() => {
    api
      .get<BlogPostListItem[]>("/api/blog")
      .then(setPosts)
      .catch(() => setError(true))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="pt-40 pb-32 min-h-screen bg-white dark:bg-[#0B1121]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-heading font-black mb-6 text-neutral-900 dark:text-white tracking-tighter"
          >
            From the{" "}
            <span className="text-himalaya-accent dark:text-[#4285F4]">Blog</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sans text-neutral-500 dark:text-neutral-400 text-lg md:text-xl leading-relaxed"
          >
            Ideas, updates, and things we've learned building software.
          </motion.p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-neutral-400" size={28} />
          </div>
        ) : error ? (
          <p className="text-neutral-500">Couldn't load posts right now. Please try again shortly.</p>
        ) : posts.length === 0 ? (
          <p className="text-neutral-500">No posts published yet — check back soon.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.6 }}
              >
                <Link to={`/blog/${post.slug}`} className="group block h-full">
                  <div className="rounded-2xl overflow-hidden border border-neutral-200/60 dark:border-white/10 bg-neutral-50 dark:bg-neutral-900/50 h-full flex flex-col transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)]">
                    {post.cover_image_url && (
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          src={post.cover_image_url}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="p-6 flex flex-col flex-1">
                      {post.published_at && (
                        <span className="text-xs font-bold uppercase tracking-wider text-himalaya-accent dark:text-[#4285F4] mb-3">
                          {formatDate(post.published_at)}
                        </span>
                      )}
                      <h2 className="font-heading font-bold text-xl text-neutral-900 dark:text-white mb-3 leading-snug group-hover:text-himalaya-accent dark:group-hover:text-[#4285F4] transition-colors">
                        {post.title}
                      </h2>
                      {post.excerpt && (
                        <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed mb-4 flex-1">
                          {post.excerpt}
                        </p>
                      )}
                      <span className="inline-flex items-center gap-1 text-sm font-bold text-neutral-900 dark:text-white">
                        Read more <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
