/* cspell:disable */
"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Section, SectionHeader, Button } from "../components/UI";
import { ArrowRight } from "lucide-react";
import { servicesData } from "../data/services";
import BlockRevealText from "../components/BlockRevealText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const Services: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-44 pb-32 bg-neutral-900 dark:bg-black text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="absolute inset-0 z-0 bg-linear-to-b from-neutral-900/50 to-neutral-900"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-4xl">
            <span className="text-[#3e7544] font-sans font-bold tracking-[0.2em] uppercase mb-6 inline-block">
              What We Do
            </span>

            <div className="flex flex-col items-start gap-2 mb-8">
              <BlockRevealText
                text="Engineering"
                fontSize="text-6xl md:text-7xl lg:text-8xl"
                blockColor="#3e7544"
                textColor="#ffffff"
                className="font-heading font-bold tracking-tight leading-[0.9]"
              />
              <BlockRevealText
                text="Impact."
                fontSize="text-6xl md:text-7xl lg:text-8xl"
                blockColor="#ffffff"
                textColor="transparent"
                className="font-heading font-bold tracking-tight leading-[0.9] bg-clip-text bg-linear-to-r from-white to-neutral-500"
              />
            </div>

            <div className="flex flex-col items-start gap-1 max-w-2xl">
              <BlockRevealText
                text="We don't just write code; we solve complex"
                fontSize="text-xl md:text-2xl"
                blockColor="#3e7544"
                textColor="#d4d4d4"
                className="font-light font-sans"
                delay={0.1}
              />
              <BlockRevealText
                text="business problems through technology. Our"
                fontSize="text-xl md:text-2xl"
                blockColor="#3e7544"
                textColor="#d4d4d4"
                className="font-light font-sans"
                delay={0.2}
              />
              <BlockRevealText
                text="comprehensive service suite is designed to"
                fontSize="text-xl md:text-2xl"
                blockColor="#3e7544"
                textColor="#d4d4d4"
                className="font-light font-sans"
                delay={0.3}
              />
              <BlockRevealText
                text="take you from concept to market leadership."
                fontSize="text-xl md:text-2xl"
                blockColor="#3e7544"
                textColor="#d4d4d4"
                className="font-light font-sans"
                delay={0.4}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Modern Man-Made Bento Grid */}
      <Section className="bg-white dark:bg-neutral-950">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 md:gap-8 max-w-7xl mx-auto">
          {servicesData.map((service, index) => {
            const cardRef = useRef<HTMLDivElement>(null);

            // Random-ish rotation values for a "hand-placed" feel
            const rotations = [
              "hover:rotate-2",
              "hover:-rotate-3",
              "hover:rotate-3",
              "hover:-rotate-2",
            ];
            const rotation = rotations[index % rotations.length];

            // Bento sizing logic: make some cards wide, some tall
            const colSpan =
              index === 0 || index === 3 ? "md:col-span-4" : "md:col-span-2";

            useEffect(() => {
              if (!cardRef.current) return;
              gsap.fromTo(
                cardRef.current,
                { opacity: 0, y: 80, scale: 0.9, rotate: -2 },
                {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  rotate: 0,
                  duration: 0.8,
                  ease: "power4.out",
                  scrollTrigger: {
                    trigger: cardRef.current,
                    start: "top 95%",
                    toggleActions: "play none none reverse",
                  },
                  delay: (index % 3) * 0.1,
                },
              );
            }, [index]);

            return (
              <div
                key={index}
                ref={cardRef}
                className={`group relative p-10 min-h-96 flex flex-col transition-all duration-500 will-change-transform ${colSpan}`}
              >
                {/* THE "MAN-MADE" BOX: Offset border and solid shadow */}
                <div
                  className={`absolute inset-0 z-0 bg-neutral-50 dark:bg-neutral-900 border-2 border-neutral-900 dark:border-neutral-700 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] 
                  ${rotation} group-hover:scale-[1.02] group-hover:bg-white dark:group-hover:bg-neutral-800 group-hover:border-[#3e7544]
                  shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.05)]
                  group-hover:shadow-[12px_12px_0px_0px_rgba(62,117,68,0.3)]`}
                />

                <div className="relative z-10 flex flex-col h-full pointer-events-none">
                  <div className="mb-10 text-[#3e7544] dark:text-green-400 group-hover:scale-110 transition-transform duration-500 origin-left">
                    {React.cloneElement(service.icon as React.ReactElement<any>, {
                      size: 48,
                      strokeWidth: 1,
                    })}
                  </div>

                  <h3 className="text-3xl font-bold font-heading text-neutral-900 dark:text-white mb-4 tracking-tighter">
                    {service.title}
                  </h3>

                  <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed mb-8 grow font-sans max-w-md">
                    {service.shortDesc}
                  </p>

                  <div className="flex flex-wrap gap-3 mb-10">
                    {service.techStack.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-black font-sans uppercase tracking-tighter text-neutral-400 dark:text-neutral-500 border border-neutral-200 dark:border-neutral-800 px-3 py-1 rounded-full group-hover:border-[#3e7544]/30 group-hover:text-[#3e7544]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pointer-events-auto">
                    <Button
                      to={`/services/${service.id}`}
                      variant="text"
                      className="px-0! text-black dark:text-white font-bold group-hover:text-[#3e7544]"
                    >
                      Explore Project{" "}
                      <ArrowRight
                        size={18}
                        className="ml-3 group-hover:translate-x-2 transition-transform"
                      />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Process Section */}
      <Section className="bg-neutral-50 dark:bg-neutral-900/50">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeader title="Process" subtitle="How We Deliver" large />
            <div className="space-y-12 mt-12">
              {[
                {
                  title: "01. Discovery",
                  text: "We dive deep into your business goals and user needs.",
                },
                {
                  title: "02. Strategy",
                  text: "Architecting the technical roadmap and selecting the right stack.",
                },
                {
                  title: "03. Execution",
                  text: "Agile development with bi-weekly sprints and transparent reporting.",
                },
                {
                  title: "04. Evolution",
                  text: "Continuous improvement, monitoring, and scaling.",
                },
              ].map((step, i) => (
                <div key={i} className="flex gap-8 group items-start">
                  <div className="shrink-0 pt-1">
                    <BlockRevealText
                      text={step.title.split(".")[0]}
                      fontSize="text-2xl"
                      blockColor="#3e7544"
                      textColor="#3e7544"
                      className="font-black font-heading"
                    />
                  </div>
                  <div className="border-l-2 border-neutral-200 dark:border-neutral-800 pl-8 group-hover:border-[#3e7544] transition-colors duration-500">
                    <h4 className="text-2xl font-bold text-neutral-900 dark:text-white mb-3 font-heading tracking-tight">
                      {step.title.split(". ")[1]}
                    </h4>
                    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans text-lg">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-150 w-full hidden lg:block overflow-hidden rounded-3xl group">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop"
              alt="Process"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
            />
            <div className="absolute inset-0 bg-[#3e7544]/10 mix-blend-multiply pointer-events-none"></div>
          </div>
        </div>
      </Section>
    </>
  );
};
