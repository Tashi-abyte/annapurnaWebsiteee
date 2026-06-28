/* cspell:disable */
"use client";

import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Section, Button } from "../components/UI";
import { ChevronRight, ArrowRight } from "lucide-react";
import { servicesData } from "../data/services";
import BlockRevealText from "../components/BlockRevealText";
import { BlockRevealGroup } from "../components/BlockRevealGroup";

export const ServiceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const service = servicesData.find((s) => s.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-black">
        <h2 className="text-4xl font-heading font-bold text-neutral-900 dark:text-white mb-4">
          Service Not Found
        </h2>
        <Button to="/services">Back to Services</Button>
      </div>
    );
  }

  // Refined line splitter: Splits by sentences but keeps them clean
  const overviewLines = service.overview
    .split(/[.!?]/)
    .filter((line) => line.trim().length > 0)
    .map((line) => line.trim() + ".");

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-48 pb-32 bg-neutral-900 dark:bg-black text-white overflow-hidden">
        <div className="absolute inset-0 z-0 scale-110 blur-sm opacity-20">
          <img
            src={service.heroImage}
            alt={service.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 z-0 bg-linear-to-t from-neutral-900 via-neutral-900/80 to-transparent"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex items-center gap-2 text-sm text-neutral-400 mb-12 font-medium uppercase tracking-widest">
            <Link
              to="/services"
              className="hover:text-[#3e7544] transition-colors"
            >
              Services
            </Link>
            <ChevronRight size={14} className="opacity-50" />
            <span className="text-[#3e7544] font-bold">{service.title}</span>
          </div>

          <div className="max-w-5xl">
            {/* Sequential Hero Reveal */}
            <BlockRevealGroup
              lines={[
                service.subtitle.split(" ").slice(0, 3).join(" "),
                service.subtitle.split(" ").slice(3).join(" "),
              ]}
              fontSize="text-5xl md:text-7xl lg:text-8xl"
              blockColor="#3e7544"
              textColor="#ffffff"
              staggerDelay={0.7} // Tightened for better momentum
              className="font-heading font-bold tracking-tighter leading-[0.85] mb-12"
            />

            {/* Sequential Description Reveal */}
            <BlockRevealGroup
              lines={overviewLines}
              fontSize="text-xl md:text-2xl"
              blockColor="#3e7544"
              textColor="#a3a3a3"
              staggerDelay={0.5}
              className="font-light font-sans max-w-3xl leading-relaxed italic"
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <Section className="bg-white dark:bg-neutral-950 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          {/* Left Navigation (Sticky) */}
          <div className="hidden lg:block lg:col-span-3">
            <div className="sticky top-32 space-y-6">
              <h4 className="font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-[0.3em] text-[10px] mb-8 border-b border-neutral-100 dark:border-neutral-900 pb-4">
                Navigation
              </h4>
              {servicesData
                .filter((s) => s.id !== service.id)
                .map((s) => (
                  <Link
                    key={s.id}
                    to={`/services/${s.id}`}
                    className="group flex items-center text-neutral-400 hover:text-[#3e7544] transition-all py-1 font-semibold text-sm"
                  >
                    <ArrowRight
                      size={14}
                      className="mr-0 w-0 opacity-0 group-hover:mr-2 group-hover:w-4 group-hover:opacity-100 transition-all duration-300"
                    />
                    {s.title}
                  </Link>
                ))}
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-9">
            {/* Capabilities: Modern Brutalist Grid */}
            <div className="mb-32">
              <div className="mb-16">
                <BlockRevealText
                  text="Capabilities"
                  fontSize="text-4xl"
                  blockColor="#3e7544"
                  textColor="currentColor"
                  className="font-heading font-bold tracking-tight"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {service.deliverables.map((item, idx) => (
                  <div
                    key={idx}
                    className="group relative p-10 h-full flex flex-col min-h-62.5"
                  >
                    {/* The "Man-Made" Offset Box */}
                    <div className="absolute inset-0 z-0 bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200 dark:border-neutral-800 transition-all duration-500 ease-out group-hover:rotate-1 group-hover:border-[#3e7544] group-hover:shadow-[20px_20px_60px_-15px_rgba(62,117,68,0.15)]" />

                    <div className="relative z-10">
                      <div className="w-10 h-1 bg-[#3e7544] mb-6 transition-all duration-500 group-hover:w-20" />
                      <h3 className="text-2xl font-bold font-heading text-neutral-900 dark:text-white mb-4">
                        {item.title}
                      </h3>
                      <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans text-lg italic">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Methodology: Sequential Reveal */}
            <div className="mb-32">
              <div className="mb-16">
                <BlockRevealText
                  text="Methodology"
                  fontSize="text-4xl"
                  blockColor="#3e7544"
                  textColor="currentColor"
                  className="font-heading font-bold tracking-tight"
                />
              </div>
              <div className="space-y-16">
                {service.approach.map((step, idx) => (
                  <div key={idx} className="flex gap-10 group">
                    <div className="shrink-0">
                      <BlockRevealText
                        text={`0${idx + 1}`}
                        fontSize="text-3xl"
                        blockColor="#3e7544"
                        textColor="#3e7544"
                        className="font-black font-heading opacity-40 group-hover:opacity-100 transition-opacity"
                      />
                    </div>
                    <div className="border-l-2 border-neutral-100 dark:border-neutral-900 pl-10 group-hover:border-[#3e7544] transition-colors duration-700">
                      <h3 className="text-3xl font-bold font-heading text-neutral-900 dark:text-white mb-4 tracking-tight">
                        {step.title}
                      </h3>
                      <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-2xl font-sans text-xl italic">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack: Clean Minimal Tags */}
            <div className="mb-32">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-400 mb-10 text-center lg:text-left">
                Engineered With
              </h4>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                {service.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-8 py-3 bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 text-neutral-900 dark:text-white font-bold text-xs uppercase tracking-widest rounded-none shadow-sm hover:border-[#3e7544] hover:bg-neutral-50 transition-all cursor-crosshair"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA Section: High Contrast Brutalist */}
            <div className="relative p-16 overflow-hidden bg-neutral-950 border border-neutral-800 rounded-none group">
              <div className="absolute top-0 right-0 w-125 h-125 bg-[#3e7544] opacity-5 blur-[120px] -mr-64 -mt-64 transition-all duration-1000 group-hover:opacity-20"></div>

              <div className="relative z-10 text-center max-w-2xl mx-auto">
                <span className="text-[#3e7544] font-black tracking-[0.5em] text-[10px] uppercase mb-6 block">
                  Ready to scale?
                </span>
                <h3 className="text-4xl md:text-5xl font-heading font-bold text-white mb-8 leading-tight">
                  Let's architect your <br /> next breakthrough.
                </h3>
                <Button
                  to={`/contact?service=${service.id}`}
                  className="bg-[#3e7544] hover:bg-white hover:text-black text-white border-none py-8 px-12 text-xl font-black uppercase tracking-tighter transition-all duration-500 rounded-none"
                >
                  Start a Conversation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
};
