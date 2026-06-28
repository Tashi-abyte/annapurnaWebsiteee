import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { Link } from "react-router-dom";

export const Section: React.FC<{
  children: React.ReactNode;
  className?: string;
  id?: string;
  dark?: boolean;
  bgImage?: string;
  parallax?: boolean;
}> = ({
  children,
  className = "",
  id,
  dark = false,
  bgImage,
  parallax = false,
}) => {
  if (bgImage) {
    return (
      <section
        id={id}
        className={`relative py-32 md:py-40 overflow-hidden ${className}`}
      >
        <div
          className={`absolute inset-0 z-0 ${parallax ? "bg-fixed" : ""}`}
          style={{
            backgroundImage: `url(${bgImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Overlay color adapts to mode unless explicitly 'dark' prop is forced (which usually means always dark bg) */}
          <div
            className={`absolute inset-0 ${dark ? "bg-neutral-900/80 dark:bg-black/80" : "bg-white/90 dark:bg-neutral-950/90"}`}
          ></div>
        </div>
        <div
          className={`container mx-auto px-6 md:px-12 relative z-10 ${dark ? "text-white" : "text-neutral-900 dark:text-white"}`}
        >
          {children}
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      className={`py-24 md:py-32 ${dark ? "bg-neutral-900 dark:bg-black text-white" : "bg-white dark:bg-himalaya-dark text-neutral-900 dark:text-neutral-100"} ${className}`}
    >
      <div className="container mx-auto px-6 md:px-12">{children}</div>
    </section>
  );
};

export const SectionHeader: React.FC<{
  title: string;
  subtitle: string;
  centered?: boolean;
  dark?: boolean;
  large?: boolean;
  className?: string;
}> = ({
  title,
  subtitle,
  centered = false,
  dark = false,
  large = false,
  className = "",
}) => {
  return (
    <div
      className={`mb-20 ${centered ? "text-center mx-auto" : ""} ${large ? "max-w-4xl" : "max-w-2xl"} ${className}`}
    >
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className={`inline-block text-[11px] font-bold tracking-[0.3em] uppercase mb-4 ${dark ? "text-blue-400" : "text-himalaya-blue dark:text-blue-400"}`}
      >
        {title}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={`font-heading font-extrabold tracking-tight leading-[1.1] ${large ? "text-5xl md:text-6xl lg:text-8xl" : "text-4xl md:text-5xl lg:text-7xl"} ${dark ? "text-white" : "text-neutral-900 dark:text-white"}`}
      >
        {subtitle}
      </motion.h2>
    </div>
  );
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "text" | "white";
  icon?: boolean;
  to?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  icon = false,
  to,
  className = "",
  ...props
}) => {
  const baseStyles =
    "relative inline-flex items-center justify-center px-8 py-4 font-bold uppercase tracking-widest text-[#10px] md:text-xs transition-all duration-500 overflow-hidden group focus:outline-none rounded-full";

  const variants = {
    primary:
      "bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:scale-105 shadow-xl hover:shadow-2xl border border-transparent",
    secondary:
      "bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white hover:bg-neutral-200 dark:hover:bg-neutral-700 border border-transparent",
    outline:
      "bg-transparent border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white hover:border-neutral-900 dark:hover:border-white",
    white:
      "bg-white text-neutral-900 hover:bg-neutral-100 border border-white hover:scale-105 shadow-xl", // specific usually for dark bgs
    text: "bg-transparent text-neutral-900 dark:text-white hover:text-himalaya-blue dark:hover:text-blue-400 px-0 py-0 pb-1 border-b border-transparent hover:border-himalaya-blue dark:hover:border-blue-400 rounded-none rounded-b-none",
  };

  const content = (
    <>
      <span className="relative z-10 flex items-center justify-center gap-2 transition-transform duration-500 group-hover:-translate-y-12">
        {children}
        {icon && <ArrowRight size={14} className="ml-2" />}
      </span>
      <span className="absolute inset-0 z-10 flex items-center justify-center gap-2 translate-y-12 transition-transform duration-500 group-hover:translate-y-0 text-current">
        {children}
        {icon && <ArrowRight size={14} className="ml-2" />}
      </span>
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        className={`${baseStyles} ${variants[variant]} ${className}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {content}
    </button>
  );
};

export const Card: React.FC<{
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
  hoverEffect?: boolean;
}> = ({ children, className = "", noPadding = false, hoverEffect = true }) => {
  return (
    <div
      className={`bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-white/10 ${hoverEffect ? "hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-2 dark:hover:border-white/20" : ""} transition-all duration-700 group ${!noPadding ? "p-10 md:p-12" : ""} rounded-2xl md:rounded-3xl ${className}`}
    >
      {children}
    </div>
  );
};

export const FadeIn: React.FC<{
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  className?: string;
}> = ({ children, delay = 0, direction = "up", className = "" }) => {
  const directions = {
    up: { y: 60, x: 0 },
    down: { y: -60, x: 0 },
    left: { x: 60, y: 0 },
    right: { x: -60, y: 0 },
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StarRating: React.FC<{ rating?: number }> = ({ rating = 5 }) => {
  return (
    <div className="flex gap-1 text-yellow-400 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={16}
          fill={i < rating ? "currentColor" : "none"}
          className={
            i < rating
              ? "text-yellow-400"
              : "text-neutral-300 dark:text-neutral-600"
          }
        />
      ))}
    </div>
  );
};
