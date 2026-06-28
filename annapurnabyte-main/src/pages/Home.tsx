/* cspell:disable */
import React, { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  Section,
  SectionHeader,
  Button,
  FadeIn,
  Card,
  StarRating,
} from "../components/UI";
import { CodeTerminal } from "../components/CodeTerminal";
import {
  Layers,
  CheckCircle2,
  Quote,
  ArrowRight,
  ArrowUpRight,
  Linkedin,
} from "lucide-react";
import { Link } from "react-router-dom";

// IMPORT YOUR LOCAL IMAGE HERE
import teamImage from "../components/assets/Image.jpg";

// ========================================================
// BLOCK REVEAL (Updated with Google Translate fix)
// ========================================================
interface BlockRevealProps {
  children: React.ReactNode;
  blockColor?: string;
  delay?: number;
  className?: string;
}

const BlockReveal: React.FC<BlockRevealProps> = ({
  children,
  blockColor = "bg-white",
  delay = 0,
  className = "",
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    // Added translate="no" and "notranslate" to prevent Translate extensions from crashing React
    <div
      ref={ref}
      translate="no"
      className={`relative inline-flex overflow-hidden align-middle notranslate ${className}`}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.01, delay: delay + 0.4 }}
      >
        {children}
      </motion.div>
      <motion.div
        className={`absolute top-0 bottom-0 z-20 ${blockColor}`}
        initial={{ left: 0, right: "100%" }}
        animate={
          isInView
            ? { left: ["0%", "0%", "100%"], right: ["100%", "0%", "0%"] }
            : { left: "0%", right: "100%" }
        }
        transition={{
          duration: 0.8,
          ease: [0.77, 0, 0.175, 1],
          times: [0, 0.5, 1],
          delay: delay,
        }}
      />
    </div>
  );
};

// ========================================================
// REVEAL TEXT COMPONENT (From Main)
// ========================================================
const RevealText = ({
  text,
  delay = 0,
  className = "",
}: {
  text: string;
  delay?: number;
  className?: string;
}) => {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="block"
      >
        {text}
      </motion.span>
    </span>
  );
};

// ========================================================
// DATA
// ========================================================
const techStack = [
  { name: "React", icon: "⚛️" },
  { name: "Node.js", icon: "🟢" },
  { name: "PostgreSQL", icon: "🗄️" },
  { name: "Python", icon: "🐍" },
  { name: "AWS", icon: "☁️" },
  { name: "Docker", icon: "🐳" },
  { name: "GraphQL", icon: "🔗" },
  { name: "Redis", icon: "⚡" },
];

const services = [
  {
    title: "Product Engineering",
    desc: "End-to-end software development from concept to scale.",
    items: ["Custom Software", "Mobile Apps", "Enterprise Platforms"],
  },
  {
    title: "Cloud & Infrastructure",
    desc: "Building resilient, scalable foundations for your business.",
    items: ["AWS/Azure/GCP", "DevOps Strategy", "Cloud Migration"],
  },
  {
    title: "Data & Intelligence",
    desc: "Turning information into your most valuable asset.",
    items: ["AI/ML Solutions", "Data Analytics", "Business Intelligence"],
  },
  {
    title: "Experience Design",
    desc: "Crafting intuitive digital journeys for humans.",
    items: ["UI/UX Design", "User Research", "Prototyping"],
  },
];

const testimonials = [];

// ========================================================
// PLATFORM DEPLOYMENTS SECTION (Updated with Staggered Animation)
// ========================================================
const PlatformDeploymentsSection: React.FC = () => {
  const products = [
    {
      title: "Data Intelligence Platform for Automotive",
      description:
        "Transforming petabytes of raw enterprise data into actionable insights.",
      link: "/portfolio",
    },
    {
      title: "AI Powered Automation & Analytics",
      description:
        "Advanced processing for safety analysis and compliance checks.",
      link: "/portfolio",
    },
    {
      title: "Enterprise Job Management System",
      description:
        "Streamlined workflow platform reducing manual operational overhead by 80%.",
      link: "/portfolio",
    },
  ];

  // Animation variants for staggering children
  const containerVariants: import("framer-motion").Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const cardVariants: import("framer-motion").Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="pt-12 pb-12">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header Animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <p className="text-[12px] font-bold uppercase tracking-[0.25em] text-[#233876] dark:text-blue-400 mb-6 pl-1">
            Our Products
          </p>
          <h2 className="text-center mx-auto text-[3.5rem] sm:text-[3.5rem] md:text-[4.5rem] lg:text-[4.5rem] font-heading font-black text-neutral-900 dark:text-white leading-[1.05] tracking-[-0.03em] max-w-250">
            Platform Deployments & Engineering Excellence
          </h2>
        </motion.div>

        {/* Product Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {products.map((product, idx) => (
            <motion.div key={idx} variants={cardVariants}>
              <Link
                to={product.link}
                className="group relative flex flex-col min-h-80 p-8 rounded-4xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0A0A0A] hover:shadow-xl dark:hover:shadow-2xl dark:hover:shadow-[#4285F4]/10 transition-all duration-500 overflow-hidden h-full"
              >
                {/* Top Left Line that expands and turns blue on hover */}
                <div className="h-0.5 w-8 bg-neutral-300 dark:bg-neutral-700 transition-all duration-500 group-hover:w-16 group-hover:bg-[#4285F4] relative z-10" />

                {/* Hover Button (Top Right scaling pop-in effect) */}
                <div className="absolute top-8 right-8 w-12 h-12 bg-[#4285F4] text-white rounded-full flex items-center justify-center opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 ease-out z-10">
                  <ArrowUpRight size={24} />
                </div>

                {/* Text Content */}
                <div className="relative z-10 w-full mt-auto">
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 pr-16 leading-snug group-hover:text-[#4285F4] transition-colors duration-300">
                    {product.title}
                  </h3>
                  <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed pr-8">
                    {product.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// ========================================================
// COLLABORATION SECTION (Updated with scroll reveals)
// ========================================================
const CollaborationSection: React.FC = () => {
  const models = [
    {
      title: "Co-Creation",
      desc: "Your domain expertise + our engineering. Shared equity, shared outcomes.",
      tag: "Best for: New strategic bets",
    },
    {
      title: "Platform Deployment",
      desc: "Proven architecture and infra solutions. Live in weeks, not years.",
      tag: "Best for: Immediate impact",
    },
    {
      title: "Tech-as-a-Service",
      desc: "Frontier R&D capability on demand. No overhead required.",
      tag: "Best for: Hard problems",
    },
  ];

  return (
    <section className="py-32 bg-[#050505] text-white relative z-10 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-24"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#4285F4] mb-6">
            Partnership Models
          </p>
          <h2 className="text-[2.5rem] sm:text-[4.5rem] md:text-[4.5rem] font-heading font-bold leading-[1.05] tracking-tight max-w-4xl">
            How We Collaborate <br className="hidden sm:block" /> With You
          </h2>
        </motion.div>

        {/* List Rows */}
        <div className="border-b border-white/10">
          {models.map((model, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="group flex flex-col lg:flex-row lg:items-center py-12 lg:py-16 border-t border-white/10 cursor-pointer"
            >
              {/* Row Title */}
              <div className="w-full lg:w-[35%] mb-6 lg:mb-0">
                <h3 className="text-3xl sm:text-4xl font-bold">
                  {model.title}
                </h3>
              </div>

              {/* Row Content */}
              <div className="w-full lg:w-1/2 flex flex-col pr-8">
                <p className="text-[#a1a1aa] text-lg sm:text-[22px] leading-relaxed mb-6 font-light transition-colors group-hover:text-white">
                  {model.desc}
                </p>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#4285F4]">
                    {model.tag}
                  </span>
                </div>
              </div>

              {/* Hover Button */}
              <div className="hidden lg:flex ml-auto w-14 h-14 rounded-full border border-white/20 items-center justify-center transition-all duration-300 group-hover:bg-white group-hover:border-white group-hover:shadow-lg">
                {/* Arrow rotates 45 degrees up and right on hover */}
                <ArrowRight
                  size={24}
                  className="text-white transition-all duration-300 group-hover:text-black group-hover:-rotate-45"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ========================================================
// TEAM SECTION (Updated with slide-in effects)
// ========================================================
const TeamSection: React.FC = () => {
  return (
    <section className="py-32 bg-white dark:bg-himalaya-dark overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-xl"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#233876] dark:text-[#4285F4] mb-6">
              Meet the team
            </p>
            <h2 className="text-[3rem] sm:text-[4.5rem] md:text-[4.5rem] font-heading font-black text-neutral-900 dark:text-white leading-[1.05] tracking-[-0.03em] mb-8">
              The Minds <br /> Behind <br /> AnnapurnaByte
            </h2>
            <p className="text-xl text-neutral-500 dark:text-neutral-400 leading-relaxed font-light">
              From leading corporate R&D divisions to architecting global scale
              systems, our team has spent decades defining the bleeding edge of
              software engineering.
            </p>
          </motion.div>

          {/* Right: Team Member Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full lg:ml-auto"
          >
            <div className="group relative w-full aspect-4/3 rounded-4xl overflow-hidden cursor-pointer shadow-xl dark:shadow-2xl dark:shadow-blue-900/10">
              <img
                src={teamImage}
                alt="Vinay Giri"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-100 group-hover:scale-105 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
              />

              <div className="absolute inset-0 bg-linear-to-t from-[#050505]/90 via-[#050505]/20 to-transparent pointer-events-none" />

              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-6 right-6 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg transform transition-transform duration-300 hover:scale-110 z-10"
              >
                <Linkedin size={22} className="text-[#0a66c2] fill-current" />
              </a>

              <div className="absolute bottom-0 left-0 w-full p-8 z-10 flex flex-col">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">
                  Vinay Giri
                </h3>
                <p className="text-[#4285F4] text-xs font-bold uppercase tracking-[0.15em] mb-6">
                  CEO & Co-Founder
                </p>

                <div className="flex flex-wrap gap-3">
                  <span className="bg-[#050505]/60 backdrop-blur-md border border-white/10 text-white text-[13px] font-medium px-4 py-2 rounded-lg">
                    Ex-DevSecOps
                  </span>
                  <span className="bg-[#050505]/60 backdrop-blur-md border border-white/10 text-white text-[13px] font-medium px-4 py-2 rounded-lg">
                    Cloud Infra
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ========================================================
// TESTIMONIALS SECTION (From Main)
// ========================================================
const TestimonialsSection: React.FC = () => {
  return (
    <Section className="py-32 bg-neutral-50 dark:bg-neutral-900 border-t border-white/5">
      <SectionHeader
        title="Testimonials"
        subtitle="Voices from the Community"
        centered
        className="mb-20"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto px-6">
        {testimonials.map((test, idx) => (
          <FadeIn key={idx} delay={idx * 0.1}>
            <Card className="group relative h-full overflow-hidden rounded-[2.5rem] bg-white dark:bg-neutral-900 border border-gray-200/80 dark:border-neutral-800 p-8 lg:p-10 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col">
              <StarRating rating={5} />
              <p className="text-[17px] font-medium text-neutral-800 dark:text-neutral-200 leading-relaxed mb-10 grow mt-6">
                "{test.text}"
              </p>
              <div className="mt-auto flex items-center gap-4">
                <div className="w-12 h-12 bg-neutral-200 dark:bg-neutral-800 rounded-full flex items-center justify-center font-bold text-neutral-500 text-lg">
                  {test.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-neutral-900 dark:text-white">
                    {test.name}
                  </h4>
                  <p className="text-xs text-neutral-500 uppercase tracking-wider">
                    {test.role}
                  </p>
                </div>
              </div>
            </Card>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
};

// ========================================================
// CTA SECTION (Updated with scale-in text)
// ========================================================
const CTASection: React.FC = () => {
  return (
    <section className="relative py-32 md:py-40 bg-[#4285F4] text-white overflow-hidden z-10">
      <div className="absolute inset-0 opacity-10 bg-noise mix-blend-overlay pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="container mx-auto px-6 md:px-12 relative z-10 text-center flex flex-col items-center"
      >
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold mb-8 tracking-tight leading-[1.1]">
          Ready to Operationalize <br className="hidden md:block" /> Your
          Strategy?
        </h2>

        <p className="text-lg md:text-2xl text-blue-100 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
          Join the visionary leaders building their foundations with
          AnnapurnaByte. Let's create something extraordinary.
        </p>

        <Link
          to="/contact"
          className="relative inline-flex items-center justify-center px-10 py-4 bg-white text-[#4285F4] text-sm font-bold uppercase tracking-widest rounded-full border border-white overflow-hidden group transition-all duration-300 shadow-xl hover:scale-105"
        >
          <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
            Get In Touch
          </span>
          <span className="absolute inset-0 bg-linear-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-all duration-500" />
        </Link>
      </motion.div>
    </section>
  );
};

// ========================================================
// HOME PAGE (Main composition)
// ========================================================
export const Home: React.FC = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div ref={container} className="relative">
      {/* ── Hero ── */}
      <section className="sticky top-0 h-screen flex items-center bg-neutral-50 dark:bg-himalaya-dark overflow-hidden z-0">
        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="w-full"
        >
          <div className="absolute right-0 top-0 w-2/3 h-full bg-blue-50/30 dark:bg-blue-900/10 -skew-x-12 translate-x-32 z-0 hidden lg:block" />

          <div className="container mx-auto px-6 md:px-12 relative z-10 pt-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="max-w-2xl">
                <FadeIn>
                  <motion.div
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="flex items-center gap-3 mb-6"
                  >
                    <span className="h-px w-12 bg-neutral-900 dark:bg-white" />
                    <span className="text-neutral-900 dark:text-white font-bold tracking-widest uppercase text-xs">
                      AnnapurnaByte Innovations
                    </span>
                  </motion.div>

                  <h1 className="font-heading font-extrabold text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.05] mb-8 text-neutral-900 dark:text-white tracking-tight">
                    <RevealText text="Frontier Tech." delay={0.1} />
                    <RevealText text="Enterprise Scale." delay={0.2} />
                    <span className="block overflow-hidden pb-4">
                      <motion.span
                        initial={{ y: "110%" }}
                        animate={{ y: 0 }}
                        transition={{
                          delay: 0.3,
                          duration: 0.8,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="block text-[#4285F4] dark:text-blue-400"
                      >
                        Delivered.
                      </motion.span>
                    </span>
                  </h1>

                  <p className="text-xl text-neutral-600 dark:text-neutral-300 mb-10 leading-relaxed font-light max-w-lg">
                    We help organisations harness robust technologies to
                    transform how they innovate, operate, and compete - from
                    concept to real-world deployment.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      to="/contact"
                      className="group relative overflow-hidden rounded-full border border-gray-500 bg-[#4285F4] text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg inline-flex items-center"
                    >
                      <span className="absolute inset-0 origin-top scale-y-0 bg-neutral-900 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100 rounded-full" />
                      <span className="relative flex items-center gap-2 px-6 py-3 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-[200%]">
                        Let's Build <ArrowRight size={14} />
                      </span>
                      <span className="absolute inset-0 flex items-center justify-center gap-2 translate-y-[200%] text-white transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
                        Let's Build <ArrowRight size={14} />
                      </span>
                    </Link>

                    <Link
                      to="/portfolio"
                      className="group relative overflow-hidden rounded-full border border-gray-500 bg-transparent text-gray-900 dark:text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg inline-flex items-center justify-center"
                    >
                      <span className="absolute inset-0 origin-bottom scale-y-0 bg-gray-900 dark:bg-white transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100 rounded-full" />
                      <span className="relative z-10 px-6 py-3 transition-colors duration-300 group-hover:text-white dark:group-hover:text-gray-900">
                        See Our Work
                      </span>
                    </Link>
                  </div>
                </FadeIn>
              </div>

              <div className="relative hidden lg:flex h-125 items-center justify-center">
                <FadeIn delay={0.3} className="w-full">
                  {/* To implement the live typing effect here, you will need to edit this imported component directly */}
                  <CodeTerminal />
                </FadeIn>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <div className="relative z-10 bg-white dark:bg-himalaya-dark shadow-[0_-50px_100px_rgba(0,0,0,0.1)]">
        {/* ── Trusted By Strip ── */}
        <div className="py-12 bg-white dark:bg-himalaya-dark relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-32 bg-himalaya-blue/5 blur-[120px] pointer-events-none" />

          <div className="container mx-auto px-6 md:px-12 relative z-10">
            <div className="text-center mb-12">
              <p className="text-[18px] md:text-[25px] font-bold uppercase tracking-[0.4em] text-neutral-400 dark:text-neutral-100 flex flex-wrap justify-center gap-x-[0.5em] gap-y-2">
                {"Engineered with Industry Standards"
                  .split(" ")
                  .map((word, i) => (
                    <motion.span
                      key={i}
                      initial={{
                        opacity: 0,
                        scale: 0.8,
                        y: 10,
                        filter: "blur(4px)",
                      }}
                      whileInView={{
                        opacity: 1,
                        scale: 1,
                        y: 0,
                        filter: "blur(0px)",
                      }}
                      viewport={{ once: false, margin: "-50px" }}
                      transition={{
                        duration: 0.4,
                        delay: i * 0.08,
                        ease: [0.175, 0.885, 0.32, 1.1],
                      }}
                      className="inline-block"
                    >
                      {word}
                    </motion.span>
                  ))}
              </p>
            </div>

            <div className="relative overflow-hidden mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
              {/* Note: Ensure 'animate-marquee' is configured in your tailwind.config.js as discussed */}
              <div className="flex gap-6 animate-marquee whitespace-nowrap py-4">
                {[...techStack, ...techStack].map((tech, idx) => (
                  <div
                    key={idx}
                    className="group relative min-w-44 p-8 bg-white dark:bg-white/5 backdrop-blur-sm border border-neutral-200 rounded-4xl dark:border-white/10 flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:-translate-y-2 hover:border-himalaya-blue/50 dark:hover:border-blue-500/50 hover:shadow-xl shadow-sm"
                  >
                    <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-transparent group-hover:border-himalaya-blue transition-colors duration-500 rounded-tr-xl" />
                    <span className="text-3xl group-hover:scale-110 transition-transform duration-300">
                      {tech.icon}
                    </span>
                    <span className="text-sm font-bold tracking-tight text-neutral-700 dark:text-neutral-300 group-hover:text-himalaya-blue dark:group-hover:text-blue-400 transition-colors">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <PlatformDeploymentsSection />
        <CollaborationSection />
        <TeamSection />

        {/* ── Philosophy Section ── */}
        <Section
          bgImage="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000&auto=format&fit=crop"
          parallax
          dark
          className="py-24 md:py-32 text-center"
        >
          <div className="max-w-5xl mx-auto px-6 flex flex-col items-center">
            <div className="mb-8">
              <BlockReveal delay={0.0} blockColor="bg-blue-400">
                <p className="uppercase tracking-[0.4em] text-blue-400 font-semibold cursor-default">
                  Our Philosophy
                </p>
              </BlockReveal>
            </div>

            <div className="mb-16 flex flex-col items-center gap-2 md:gap-4">
              <BlockReveal
                delay={0.15}
                blockColor="bg-white"
                className="shadow-2xl"
              >
                <h2 className="text-3xl md:text-6xl font-black text-neutral-900 bg-white px-6 py-2 md:py-4 uppercase tracking-tighter">
                  Talent is universal.
                </h2>
              </BlockReveal>
              <BlockReveal
                delay={0.3}
                blockColor="bg-blue-500"
                className="shadow-2xl"
              >
                <h2 className="text-3xl md:text-6xl font-black text-white bg-blue-500 px-6 py-2 md:py-4 uppercase tracking-tighter">
                  Opportunity is not.
                </h2>
              </BlockReveal>
            </div>

            <div className="max-w-4xl mx-auto flex flex-col items-center gap-3 md:gap-4 text-xs md:text-xl font-medium tracking-widest uppercase">
              <BlockReveal delay={0.45} blockColor="bg-neutral-800">
                <span className="text-neutral-200">
                  We believe that the next generation of
                </span>
              </BlockReveal>
              <BlockReveal delay={0.55} blockColor="bg-white">
                <span className="text-neutral-900 bg-white px-4 py-1 font-bold">
                  digital innovation
                </span>
              </BlockReveal>
              <BlockReveal delay={0.65} blockColor="bg-neutral-800">
                <span className="text-neutral-200">
                  will come from unexpected places.
                </span>
              </BlockReveal>
            </div>

            <div className="mt-20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.6, duration: 0.6 }}
              >
                <Link
                  to="/about"
                  className="relative inline-flex items-center justify-center px-8 py-3 rounded-full border border-white text-white overflow-hidden group transition-all duration-300 hover:scale-105 shadow-xl"
                >
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                    Read Our Story
                  </span>
                  <span className="absolute inset-0 bg-linear-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                </Link>
              </motion.div>
            </div>
          </div>
        </Section>

        {/* ── Expertise Section ── */}
        <Section className="bg-slate-50 dark:bg-himalaya-dark py-24">
          <SectionHeader
            title="Expertise"
            subtitle="Comprehensive Digital Solutions"
            centered
            className="mb-24"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-7xl mx-auto">
            {services.map((s, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Card className="group relative h-full overflow-hidden rounded-[2.5rem] bg-white dark:bg-neutral-900 border border-gray-200/80 dark:border-neutral-800 p-8 lg:p-10 shadow-sm hover:shadow-xl transition-all duration-500">
                  <div className="absolute top-8 right-8 z-0">
                    <span className="text-[100px] leading-none font-bold text-gray-200/60 dark:text-neutral-800/50 tracking-tighter group-hover:text-blue-100 group-hover:-translate-y-2 transition-all duration-500 block">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-linear-to-t from-blue-50/40 to-transparent dark:from-blue-900/10 dark:to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0" />
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="w-15 h-15 mb-10 bg-white dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 shadow-sm rounded-2xl flex items-center justify-center text-slate-700 dark:text-slate-300 group-hover:bg-himalaya-blue group-hover:text-white group-hover:border-himalaya-blue transition-all duration-500">
                      <Layers size={24} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-[26px] font-bold text-slate-900 dark:text-white mb-4 tracking-tight group-hover:text-himalaya-blue dark:group-hover:text-blue-400 transition-colors duration-500">
                      {s.title}
                    </h3>
                    <p className="text-[15px] text-slate-500 dark:text-neutral-400 leading-relaxed mb-10 pr-10 group-hover:text-slate-700 dark:group-hover:text-neutral-300 transition-colors duration-500">
                      {s.desc}
                    </p>
                    <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
                      {s.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center text-[14px] text-slate-600 dark:text-neutral-400 font-medium group-hover:text-slate-900 dark:group-hover:text-neutral-200 transition-colors duration-500"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-neutral-600 mr-3 shrink-0 group-hover:bg-himalaya-blue group-hover:scale-125 transition-all duration-500" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Section>

        <TestimonialsSection />
        <CTASection />
      </div>
    </div>
  );
};
