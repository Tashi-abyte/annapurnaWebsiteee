import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Section, SectionHeader, Button, FadeIn } from "../components/UI";
import { Send, Loader2, AlertCircle } from "lucide-react";
import { servicesData } from "../data/services";
import { api, ApiError } from "../lib/api";

export const Contact: React.FC = () => {
  const location = useLocation();
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
    service: "general",
  });
  // Honeypot: a field real visitors never see or fill (hidden via CSS
  // below). Bots that auto-fill every input on the page populate it,
  // and the backend silently drops anything that comes in with this set.
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // Populate service and message from URL param or route state
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const serviceParam = searchParams.get("service");

    // Check both URL query parameters and React Router internal state object
    const messageParam = searchParams.get("message") || location.state?.message;

    setFormState((prev) => {
      let newState = { ...prev };

      if (serviceParam) {
        const serviceExists = servicesData.some((s) => s.id === serviceParam);
        if (serviceExists) {
          newState.service = serviceParam;
        }
      }

      if (messageParam) {
        newState.message = messageParam;
      }

      return newState;
    });
  }, [location]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      await api.post("/api/contact", {
        name: formState.name,
        email: formState.email,
        message: formState.message,
        service: formState.service,
        website, // honeypot - always empty for real visitors
      });

      setStatus("success");
      setFormState({ name: "", email: "", message: "", service: "general" });
      setWebsite("");
    } catch (error) {
      console.error("❌ Submission Error:", error);
      setStatus("error");

      if (error instanceof ApiError && error.status === 429) {
        setErrorMessage(
          "You've sent a few messages in a row — please wait a minute before trying again.",
        );
      } else if (error instanceof ApiError) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage(
          "Encountered unexpected error. Please try again later or contact us at info@annapurnabyte.com",
        );
      }
    }
  };

  return (
    <div className="pt-20">
      <Section className="min-h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
          {/* Left Side: Contact Info */}
          <FadeIn>
            <div>
              <SectionHeader
                title="Contact"
                subtitle="Let's build something extraordinary together."
                large
              />
              <div className="space-y-12 text-lg text-neutral-600 dark:text-neutral-300">
                <p>
                  Ready to transform your business? Our team of experts in
                  Birgunj is ready to partner with you.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-bold text-neutral-900 dark:text-white mb-2 uppercase tracking-wide text-sm">
                      General Inquiries
                    </h4>
                    <p>info@annapurnabyte.com</p>
                    <p>+977 9864837534</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-900 dark:text-white mb-2 uppercase tracking-wide text-sm">
                      Visit Us
                    </h4>
                    <p>
                      Opposite of MiniLand School <br /> Panitanki-08, Birgunj,
                      Nepal
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Right Side: Form */}
          <div className="bg-neutral-50 dark:bg-neutral-900 p-8 md:p-12 rounded-3xl shadow-sm">
            {status === "success" ? (
              <div className="h-full flex flex-col justify-center items-center text-center animate-in fade-in zoom-in duration-300">
                <div className="w-16 h-16 bg-blue-600 text-white flex items-center justify-center rounded-full mb-6">
                  <Send size={24} />
                </div>
                <h3 className="text-2xl font-bold font-heading mb-2 text-neutral-900 dark:text-white">
                  Message Sent
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 mb-8">
                  We've received your request. Expect a reply within 24 hours.
                </p>
                <Button onClick={() => setStatus("idle")} variant="text">
                  Send another
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Honeypot field - hidden from real visitors via CSS,
                    but bots that fill every input will populate it. */}
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    width: 0,
                    height: 0,
                    overflow: "hidden",
                    opacity: 0,
                    pointerEvents: "none",
                  }}
                >
                  <label htmlFor="website">Website</label>
                  <input
                    type="text"
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full bg-transparent border-b border-neutral-300 dark:border-neutral-700 py-3 focus:border-blue-500 focus:outline-none transition-colors text-lg text-neutral-900 dark:text-white"
                    placeholder="Your Name"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full bg-transparent border-b border-neutral-300 dark:border-neutral-700 py-3 focus:border-blue-500 focus:outline-none transition-colors text-lg text-neutral-900 dark:text-white"
                    placeholder="you@company.com"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2"
                  >
                    Service
                  </label>
                  <select
                    id="service"
                    className="w-full bg-transparent border-b border-neutral-300 dark:border-neutral-700 py-3 focus:border-blue-500 focus:outline-none transition-colors text-lg text-neutral-900 dark:text-white cursor-pointer"
                    value={formState.service}
                    onChange={(e) =>
                      setFormState({ ...formState, service: e.target.value })
                    }
                  >
                    <option value="general" className="dark:bg-neutral-800">
                      General Inquiry
                    </option>
                    {servicesData.map((s) => (
                      <option
                        key={s.id}
                        value={s.id}
                        className="dark:bg-neutral-800"
                      >
                        {s.title}
                      </option>
                    ))}
                    <option value="career" className="dark:bg-neutral-800">
                      Careers
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    className="w-full bg-transparent border-b border-neutral-300 dark:border-neutral-700 py-3 focus:border-blue-500 focus:outline-none transition-colors text-lg text-neutral-900 dark:text-white resize-none"
                    placeholder="How can we help?"
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                  />
                </div>

                {status === "error" && (
                  <div className="flex items-start gap-2 text-red-500 text-sm bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-100 dark:border-red-900/50">
                    <AlertCircle size={20} className="shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full"
                  disabled={status === "loading"}
                >
                  {status === "loading" ? (
                    <span className="flex items-center justify-center">
                      <Loader2 className="animate-spin mr-2" size={16} />{" "}
                      Sending...
                    </span>
                  ) : (
                    "Send Message"
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </Section>
    </div>
  );
};
