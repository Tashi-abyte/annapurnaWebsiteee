import React from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { productsData } from "../data/products";

export const Portfolio = () => {
  return (
    <div className="pt-40 pb-32 min-h-screen bg-white dark:bg-[#0B1121] overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header Section */}
        <div className="max-w-3xl mb-24">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-heading font-black mb-6 text-neutral-900 dark:text-white tracking-tighter"
          >
            Our{" "}
            <span className="text-himalaya-accent dark:text-[#4285F4]">
              Products
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sans text-neutral-500 dark:text-neutral-400 text-lg md:text-xl leading-relaxed"
          >
            Discover the powerful, AI-driven platforms we've built to transform
            global brand operations and accelerate digital scale.
          </motion.p>
        </div>

        {/* Product Cards List */}
        <div className="flex flex-col gap-12">
          {productsData.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="relative group bg-neutral-50 dark:bg-neutral-900/50 rounded-4xl border border-neutral-200 dark:border-neutral-800 p-8 md:p-12 lg:p-16 overflow-hidden flex flex-col xl:flex-row gap-12 lg:gap-16 items-center"
            >
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-himalaya-accent/5 dark:bg-[#4285F4]/5 blur-[100px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/2" />

              {/* Text content (Left) */}
              <div className="w-full xl:w-5/12 relative z-10 flex flex-col justify-center h-full">
                {product.isNewRelease && (
                  <div className="inline-flex items-center gap-2 mb-6 uppercase tracking-widest text-[10px] font-bold text-himalaya-accent dark:text-[#4285F4]">
                    <span className="w-1.5 h-1.5 rounded-full bg-himalaya-accent dark:bg-[#4285F4] animate-pulse" />
                    New Release
                  </div>
                )}

                <h2 className="text-4xl md:text-5xl font-heading font-bold text-neutral-900 dark:text-white mb-6 leading-tight tracking-tight group-hover:text-himalaya-accent transition-colors duration-500">
                  {product.title}
                </h2>

                <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed mb-10">
                  {product.tagline}
                </p>

                <div className="flex items-center gap-4 mt-auto">
                  <Link
                    to={`/portfolio/${product.id}`}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-900 dark:bg-white text-white dark:text-black rounded-full font-bold text-sm transition-all duration-300 hover:scale-105"
                  >
                    View Details
                    <ArrowRight size={16} />
                  </Link>

                  <Link
                    to="/contact"
                    state={{
                      message: `Hi! I'm interested in the ${product.title} product and would like to request a demo or learn more.`,
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white rounded-full font-bold text-sm transition-all duration-300 hover:border-neutral-900 dark:hover:border-white"
                  >
                    Request Demo
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>

              {/* Image Preview (Right) */}
              <Link
                to={`/portfolio/${product.id}`}
                className="w-full xl:w-7/12 relative cursor-pointer group-hover:scale-[1.02] transition-transform duration-700 ease-out z-10"
              >
                <div className="absolute inset-0 bg-linear-to-tr from-himalaya-accent/10 to-transparent dark:from-[#4285F4]/10 rounded-2xl blur-xl transform translate-y-4 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 shadow-xl bg-white dark:bg-black">
                  <div className="absolute top-0 left-0 w-full h-8 bg-neutral-100 dark:bg-neutral-900 flex items-center px-4 gap-2 border-b border-neutral-200 dark:border-neutral-800 z-10">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                    </div>
                    <div className="mx-auto text-[10px] text-neutral-400 font-mono opacity-50">
                      {product.demoUrl}
                    </div>
                  </div>
                  <img
                    src={product.demoImage}
                    alt={`${product.title} Preview`}
                    className="w-full h-auto pt-8 object-cover object-top"
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
