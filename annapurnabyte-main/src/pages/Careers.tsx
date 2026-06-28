import React, { useState, useEffect } from "react";
import { X, Send, CheckCircle2, Loader2, Upload } from "lucide-react";
import { API_URL } from "../lib/api";

export const Careers = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  // Bulletproof Scroll Lock
  useEffect(() => {
    if (!isModalOpen) return;

    // 1. Save original styles
    const originalHtmlOverflow = document.documentElement.style.overflow;
    const originalBodyOverflow = document.body.style.overflow;

    // 2. Lock both HTML and Body (Required for iOS Safari & standard native scroll)
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    // 3. Try to stop Lenis globally (if exposed to window)
    const lenis = (window as any).lenis;
    if (lenis && typeof lenis.stop === "function") {
      lenis.stop();
    }

    // Cleanup when modal closes
    return () => {
      document.documentElement.style.overflow = originalHtmlOverflow;
      document.body.style.overflow = originalBodyOverflow;

      if (lenis && typeof lenis.start === "function") {
        lenis.start();
      }
    };
  }, [isModalOpen]);

  const jobs: { title: string; type: string }[] = [
    // { title: 'Principal Backend Engineer', type: 'Birgunj • Equity Options' }
  ];

  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    // Backend expects job_title (snake_case form field), not jobTitle.
    formData.append("job_title", selectedJob);

    try {
      const response = await fetch(`${API_URL}/api/careers/apply`, {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setStatus("success");
        setTimeout(() => {
          setIsModalOpen(false);
          setStatus("idle");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }, 3000);
      } else {
        const text = await response.text();
        let detail = "Something went wrong. Please try again.";
        try {
          detail = text ? JSON.parse(text).detail || detail : detail;
        } catch {
          // keep default message
        }
        if (response.status === 429) {
          detail = "Too many applications submitted — please wait a minute and try again.";
        }
        setErrorMessage(detail);
        throw new Error(detail);
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <div className="pt-32 pb-20 min-h-screen bg-white dark:bg-[#0f051d] transition-colors duration-500 font-sans">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 text-neutral-900 dark:text-white tracking-tighter">
            No Middle Management. <br />
            <span className="text-himalaya-blue dark:text-transparent dark:bg-clip-text dark:bg-linear-to-r dark:from-blue-400 dark:to-purple-400">
              Just Code.
            </span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed font-sans">
            We are looking for{" "}
            <strong className="text-neutral-900 dark:text-white">
              Founding Engineers
            </strong>
            . People who want to talk directly to the client, architect the
            solution, and ship it.
          </p>
        </div>

        {/* JOB LISTINGS */}
        {jobs.length > 0 ? (
          <div className="space-y-6">
            {jobs.map((job, i) => (
              <div
                key={i}
                className="group bg-neutral-50 dark:bg-neutral-900 hover:bg-white dark:hover:bg-neutral-800 p-8 border border-neutral-200 dark:border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 shadow-sm hover:shadow-xl transition-all rounded-[100px]"
              >
                <div>
                  <h3 className="font-heading font-bold text-2xl text-neutral-900 dark:text-white mb-1 tracking-tight">
                    {job.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 font-mono text-sm">
                    {job.type}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSelectedJob(job.title);
                    setIsModalOpen(true);
                  }}
                  className="px-8 py-3 bg-neutral-900 dark:bg-white text-white dark:text-black font-bold font-sans uppercase tracking-widest hover:bg-himalaya-blue dark:hover:bg-blue-400 transition-colors rounded-xl text-sm"
                >
                  Join the Squad
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="relative bg-neutral-50 dark:bg-[#1a0b3b] rounded-4xl p-12 md:p-24 overflow-hidden border border-neutral-200 dark:border-white/10 shadow-2xl text-center">
            <h2 className="text-4xl md:text-6xl font-heading font-bold text-neutral-900 dark:text-white mb-6 tracking-tight">
              No Open Roles Currently.
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
              We are not actively hiring at the moment, but we are always
              looking for exceptional talent. Send us your resume, and we will
              reach out to you shortly when a fitting role opens up.
            </p>
          </div>
        )}

        {/* APPLICATION MODAL */}
        {isModalOpen && (
          <div
            className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
            // Tells Lenis to completely ignore all scroll events originating from this overlay
            data-lenis-prevent="true"
            // Intercepts events before they bubble up to the global window listener
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            // Bonus: Allow clicking outside the modal to close it
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsModalOpen(false);
            }}
          >
            <div
              data-lenis-prevent="true"
              className="bg-white dark:bg-[#1a0b3b] w-full max-w-lg rounded-3xl p-6 relative shadow-2xl border border-white/10 overflow-y-auto max-h-[95vh] font-sans overscroll-contain"
            >
              {status === "success" ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-heading font-bold text-neutral-900 dark:text-white mb-2">
                    Application Sent!
                  </h3>
                </div>
              ) : (
                <>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="absolute top-5 right-5 text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
                  >
                    <X size={24} />
                  </button>
                  <h3 className="text-xl font-heading font-bold text-neutral-900 dark:text-white mb-5 tracking-tight">
                    Apply for{" "}
                    <span className="text-blue-600 dark:text-blue-400">
                      {selectedJob}
                    </span>
                  </h3>

                  <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 md:grid-cols-2 gap-3"
                  >
                    <input
                      required
                      name="name"
                      type="text"
                      placeholder="Full Name"
                      className="career-input font-sans text-sm"
                    />
                    <input
                      required
                      name="email"
                      type="email"
                      placeholder="Email Address"
                      className="career-input font-sans text-sm"
                    />
                    <input
                      required
                      name="phone"
                      type="text"
                      placeholder="Phone Number"
                      className="career-input font-sans text-sm"
                    />
                    <input
                      required
                      name="address"
                      type="text"
                      placeholder="Current Address"
                      className="career-input font-sans text-sm"
                    />
                    <input
                      required
                      name="experience"
                      type="number"
                      placeholder="Years of Experience"
                      className="career-input md:col-span-2 font-sans text-sm"
                    />

                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-neutral-500 dark:text-neutral-400 mb-1 font-sans">
                        Upload CV/Resume (PDF)
                      </label>
                      <div className="relative group h-24">
                        <input
                          required
                          name="resume"
                          type="file"
                          accept=".pdf"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                        <div className="w-full h-full bg-neutral-100 dark:bg-white/5 border-2 border-dashed border-neutral-300 dark:border-white/10 rounded-xl flex flex-col items-center justify-center gap-1 group-hover:border-blue-500 transition-colors">
                          <Upload
                            size={20}
                            className="text-blue-500 dark:text-blue-400"
                          />
                          <span className="text-neutral-600 dark:text-neutral-300 font-sans text-xs">
                            Click to upload PDF
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      disabled={status === "loading"}
                      className="md:col-span-2 w-full py-3 bg-neutral-900 dark:bg-white text-white dark:text-black font-bold font-sans uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-himalaya-blue dark:hover:bg-blue-400 disabled:opacity-50 transition-all shadow-lg rounded-xl mt-2 text-xs"
                    >
                      {status === "loading" ? (
                        <Loader2 className="animate-spin" />
                      ) : (
                        <Send size={16} />
                      )}
                      {status === "loading"
                        ? "Sending..."
                        : "Submit Application"}
                    </button>

                    {status === "error" && errorMessage && (
                      <p className="md:col-span-2 text-red-500 text-xs text-center">
                        {errorMessage}
                      </p>
                    )}
                  </form>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      <style>{`
        .career-input {
          font-family: var(--font-sans);
          width: 100%;
          background: rgba(0, 0, 0, 0.05);
          border: 1px solid rgba(0, 0, 0, 0.1);
          padding: 0.75rem;
          border-radius: 1rem;
          color: inherit;
          outline: none;
          transition: all 0.2s;
        }
        .dark .career-input {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: white;
        }
      `}</style>
    </div>
  );
};
