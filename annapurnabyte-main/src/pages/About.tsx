import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Section, SectionHeader, FadeIn, Card } from "../components/UI";
import { Target, Heart, Globe } from "lucide-react";

// --- LOOPING TYPING & BACKSPACE COMPONENT ---
const TypingText = ({ text }: { text: string }) => {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(
      () => {
        if (!isDeleting && index < text.length) {
          setDisplayText((prev) => prev + text[index]);
          setIndex((prev) => prev + 1);
        } else if (isDeleting && index > 0) {
          setDisplayText((prev) => prev.slice(0, -1));
          setIndex((prev) => prev - 1);
        } else if (index === text.length) {
          setTimeout(() => setIsDeleting(true), 2000); // Pause before delete
        } else if (index === 0 && isDeleting) {
          setIsDeleting(false);
        }
      },
      isDeleting ? 70 : 150,
    );
    return () => clearTimeout(timeout);
  }, [index, isDeleting, text]);

  return (
    <span className="font-heading">
      {displayText}
      <motion.span
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 0.8 }}
        className="inline-block w-2 h-[0.8em] bg-himalaya-blue ml-2 align-middle"
      />
    </span>
  );
};

export const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div ref={containerRef} className="relative font-sans">
      {/* Hero Section */}
      <section className="sticky top-0 h-screen flex items-center bg-neutral-50 dark:bg-himalaya-dark overflow-hidden z-0">
        <div className="absolute top-0 right-0 w-160 h-160 bg-himalaya-blue/5 dark:bg-blue-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="container mx-auto px-6 md:px-12 relative z-10 w-full"
        >
          <FadeIn>
            <div className="flex items-center gap-4 mb-8">
              <span className="w-12 h-px bg-himalaya-blue dark:bg-blue-400"></span>
              <span className="text-sm font-bold tracking-[0.2em] uppercase text-himalaya-blue dark:text-blue-400 font-sans">
                Behind The Code
              </span>
            </div>

            <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-heading font-black mb-12 tracking-tighter text-neutral-900 dark:text-white leading-none">
              <TypingText text="Our Story..." />
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-8 lg:col-start-3 relative">
                <span className="absolute -left-8 md:-left-12 -top-6 text-6xl md:text-8xl text-himalaya-blue/20 dark:text-blue-400/20 leading-none">
                  "
                </span>
                <p className="text-2xl md:text-4xl text-neutral-600 dark:text-neutral-300 leading-snug font-light tracking-tight font-sans">
                  We are a team of senior engineers who decided to leave the
                  corporate grind to build something of our own.
                  <span className="font-semibold text-neutral-900 dark:text-white block mt-4 font-sans">
                    We bring Fortune 500 discipline to high-growth startups.
                  </span>
                </p>
              </div>
            </div>
          </FadeIn>
        </motion.div>
      </section>

      <div className="relative z-10 bg-white dark:bg-himalaya-dark shadow-[0_-50px_100px_rgba(0,0,0,0.1)]">
        <div className="w-full h-96 md:h-[60vh] bg-neutral-900 relative overflow-hidden">
          <div
            className="absolute inset-0 bg-fixed bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1549605659-32d82da3a059?q=80&w=2000&auto=format&fit=crop')",
            }}
          ></div>
          <div className="absolute inset-0 bg-linear-to-b from-neutral-50/20 via-black/40 to-white dark:from-himalaya-dark/20 dark:via-black/50 dark:to-himalaya-dark"></div>
        </div>

        {/* The Vision Section */}
        <Section className="bg-white dark:bg-himalaya-dark pt-20 pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-5 sticky top-32">
              <SectionHeader
                title="The Vision"
                subtitle="Elevating the Standard"
                className="mb-0 font-heading"
              />
            </div>

            <div className="lg:col-span-7">
              <FadeIn delay={0.2}>
                <div className="space-y-10">
                  <div className="relative pl-8 border-l-2 border-neutral-200 dark:border-neutral-800 transition-colors duration-500">
                    <p className="text-xl md:text-2xl text-neutral-600 dark:text-neutral-300 leading-relaxed font-light font-sans">
                      AnnapurnaByte was born from a shared belief:{" "}
                      <strong className="text-neutral-900 dark:text-white font-bold bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded font-sans">
                        Great code requires great communication.
                      </strong>{" "}
                      After years of working in large tech corporations, we
                      realized that the best work happens when engineers talk
                      directly to founders.
                    </p>
                  </div>

                  <div className="relative pl-8 border-l-2 border-neutral-200 dark:border-neutral-800 transition-colors duration-500">
                    <p className="text-xl md:text-2xl text-neutral-600 dark:text-neutral-300 leading-relaxed font-light font-sans">
                      We successfully delivered our first major enterprise
                      project this year, and we are now taking that momentum to
                      help more partners who value deep technical expertise over
                      flashy sales pitches.
                    </p>
                  </div>

                  <div className="relative pl-8 border-l-2 border-himalaya-blue dark:border-blue-500">
                    <p className="text-xl md:text-2xl text-neutral-900 dark:text-white leading-relaxed font-medium font-sans">
                      We aren't a massive agency with thousands of juniors. We
                      are a specialized squad of experts, and we plan to stay
                      that way.
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </Section>

        {/* Our Values Section */}
        <Section className="bg-neutral-50 dark:bg-neutral-900 relative overflow-hidden py-32">
          <div
            className="absolute inset-0 opacity-[0.05] dark:opacity-[0.03]"
            style={{
              backgroundImage:
                "radial-gradient(#4b5563 1.2px, transparent 1.2px)",
              backgroundSize: "32px 32px",
            }}
          ></div>

          <div className="relative z-10">
            <SectionHeader
              title="Our Values"
              subtitle="What Drives Us"
              centered
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-6xl mx-auto px-6">
              {/* Value Cards */}
              {[
                {
                  icon: <Target size={36} />,
                  title: "Precision",
                  desc: "We don't just write code; we craft solutions. Every pixel, every line of logic is intentional.",
                  delay: 0.1,
                },
                {
                  icon: <Heart size={36} />,
                  title: "Empathy",
                  desc: "Technology is for humans. We design with the end-user in mind, ensuring accessibility and joy.",
                  delay: 0.2,
                },
                {
                  icon: <Globe size={36} />,
                  title: "Global Mindset",
                  desc: "Rooted in local culture, but operating with global standards and communication protocols.",
                  delay: 0.3,
                },
              ].map((val, idx) => (
                <FadeIn key={idx} delay={val.delay}>
                  <Card className="group text-center h-full p-10 bg-white dark:bg-neutral-800/40 border border-neutral-300/70 dark:border-neutral-700/50 shadow-md transition-all duration-500 rounded-4xl">
                    <div className="w-20 h-20 bg-neutral-100 dark:bg-neutral-900 text-himalaya-blue dark:text-blue-400 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:bg-himalaya-blue group-hover:text-white transition-all duration-500 shadow-inner">
                      {val.icon}
                    </div>
                    {/* VALUE TITLE: SPACE GROTESK */}
                    <h3 className="text-2xl font-bold font-heading mb-4 text-neutral-900 dark:text-white tracking-tight">
                      {val.title}
                    </h3>
                    {/* VALUE DESC: PLUS JAKARTA SANS */}
                    <p className="font-sans text-neutral-500 dark:text-neutral-400 leading-relaxed">
                      {val.desc}
                    </p>
                  </Card>
                </FadeIn>
              ))}
            </div>
          </div>
        </Section>
      </div>
    </div>
  );
};
