import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

import { productsData } from "../data/products";

export const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = productsData.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="pt-40 pb-32 min-h-screen bg-white dark:bg-[#0B1121] flex flex-col items-center justify-center text-center">
        <h2 className="text-4xl font-heading font-bold text-neutral-900 dark:text-white mb-4">
          Product Not Found
        </h2>
        <Link to="/portfolio" className="text-himalaya-accent hover:underline">
          Return to Portfolio
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-40 pb-32 min-h-screen bg-white dark:bg-[#0B1121] overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        {/* Breadcrumb Navigation */}
        <div className="mb-12 flex items-center">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-neutral-500 hover:text-himalaya-accent transition-colors"
          >
            <ArrowLeft size={16} /> Back to Products
          </Link>
        </div>

        {/* Featured Product: Detail View */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative bg-neutral-50 dark:bg-neutral-900/50 rounded-[2.5rem] border border-neutral-200 dark:border-neutral-800 p-8 md:p-16 lg:p-20 overflow-hidden"
        >
          {/* Subtle Background Accent */}
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-himalaya-accent/5 dark:bg-[#4285F4]/5 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/3" />

          <div className="relative z-10 grid grid-cols-1 xl:grid-cols-2 gap-16 lg:gap-24 items-center mb-24">
            <div>
              {product.isNewRelease && (
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 mb-8 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-widest text-neutral-900 dark:text-neutral-300">
                    New Release
                  </span>
                </div>
              )}

              <h1 className="text-4xl md:text-6xl font-heading font-black text-neutral-900 dark:text-white mb-6 leading-tight tracking-tight">
                {product.title}
              </h1>

              <p className="text-xl md:text-2xl font-medium text-himalaya-accent dark:text-[#4285F4] mb-8 leading-snug">
                {product.tagline}
              </p>

              <p className="text-lg text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed mb-10">
                {product.overview}
              </p>

              <Link
                to="/contact"
                state={{
                  message: `Hi! I'm interested in the ${product.title} product and would like to request a demo or learn more.`,
                }}
                className="group inline-flex items-center gap-3 px-8 py-4 bg-neutral-900 dark:bg-white text-white dark:text-black rounded-full font-bold transition-all duration-300 hover:shadow-xl hover:scale-105"
              >
                Request Demo
                <ArrowUpRight
                  size={20}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>

            {/* Snapshot Display */}
            <div className="relative">
              <div className="absolute inset-0 bg-linear-to-tr from-himalaya-accent/20 to-transparent dark:from-[#4285F4]/20 rounded-2xl blur-2xl transform translate-y-8 pointer-events-none" />

              {/* Main Dashboard Image */}
              <div className="relative rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 shadow-2xl bg-white dark:bg-black group z-10">
                <div className="absolute top-0 left-0 w-full h-8 bg-neutral-100 dark:bg-neutral-900 flex items-center px-4 gap-2 border-b border-neutral-200 dark:border-neutral-800 z-10">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                  </div>
                  <div className="mx-auto text-[10px] text-neutral-400 font-mono">
                    {product.demoUrl}
                  </div>
                </div>
                <img
                  src={product.demoImage}
                  alt={`${product.title} Dashboard Demo`}
                  className="w-full h-auto pt-8 transform transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>

              {/* Sales Optimizer Overlaid Image */}
              {product.salesImage && (
                <motion.div
                  initial={{ opacity: 0, x: 20, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="absolute -bottom-8 -right-8 w-2/3 rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-700 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] bg-white dark:bg-neutral-900 group z-20 hidden md:block"
                >
                  <div className="absolute top-0 left-0 w-full h-6 bg-neutral-100 dark:bg-neutral-800 flex items-center px-3 border-b border-neutral-200 dark:border-neutral-700 z-10">
                    <div className="text-[9px] font-bold tracking-widest text-[#4285F4] uppercase">
                      Sales Optimizer Engine
                    </div>
                  </div>
                  <img
                    src={product.salesImage}
                    alt="Sales Optimizer Demo"
                    className="w-full h-auto pt-6 transform transition-transform duration-700 group-hover:scale-105"
                  />
                </motion.div>
              )}
            </div>
          </div>

          {/* Features Grid */}
          <div>
            <div className="mb-12 border-b border-neutral-200 dark:border-neutral-800 pb-6 flex items-center justify-between">
              <h3 className="text-2xl font-heading font-bold text-neutral-900 dark:text-white">
                Core Capabilities
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
              {product.features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="flex gap-6 group"
                >
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 flex items-center justify-center shadow-sm group-hover:border-himalaya-accent dark:group-hover:border-[#4285F4] transition-colors duration-300 text-himalaya-accent">
                    {feature.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <h4 className="text-xl font-bold text-neutral-900 dark:text-white">
                        {feature.title}
                      </h4>
                      {feature.badge && (
                        <span className="px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 rounded-full">
                          {feature.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans text-base">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
