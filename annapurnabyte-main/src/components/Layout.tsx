/* cspell:disable */
import React, { useState, useEffect, useRef } from "react";
import { NavLink, useLocation, Outlet } from "react-router-dom";
import {
  Menu,
  X,
  ArrowRight,
  Sun,
  Moon,
  Linkedin,
  Facebook,
  Phone,
  Mail,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";

// ========================================================
// 1. CONFIGURATION
// ========================================================
const SOCIAL_LINKS = [
  {
    label: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61586415267552&ref=1",
    icon: <Facebook size={12} />,
    footerIcon: <Facebook size={18} />,
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/company/abi3/posts/?feedView=all",
    icon: <Linkedin size={12} />,
    footerIcon: <Linkedin size={18} />,
  },
];

const CONTACT_INFO = {
  phone: "+977-9821134534",
  email: "info@annapurnabyte.com",
  address: "Opposite of MiniLand School, Panitanki-08, Birgunj, Nepal",
};

// ========================================================
// 2. HELPER COMPONENTS (GSAP Pill Nav)
// ========================================================
interface CustomNavItemProps {
  to: string;
  children: React.ReactNode;
  isOverlayingDark: boolean;
}

const CustomNavItem: React.FC<CustomNavItemProps> = ({
  to,
  children,
  isOverlayingDark,
}) => {
  const circleRef = useRef<HTMLSpanElement>(null);
  const pillRef = useRef<HTMLAnchorElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const hoverLabelRef = useRef<HTMLSpanElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (!pillRef.current || !circleRef.current) return;
    const layout = () => {
      const rect = pillRef.current!.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const R = ((w * w) / 4 + h * h) / (2 * h);
      const D = Math.ceil(2 * R) + 2;
      const delta =
        Math.ceil(R - Math.sqrt(Math.max(0, R * R - (w * w) / 4))) + 1;
      const originY = D - delta;
      gsap.set(circleRef.current, {
        width: D,
        height: D,
        bottom: -delta,
        xPercent: -50,
        scale: 0,
        transformOrigin: `50% ${originY}px`,
      });
      gsap.set(hoverLabelRef.current, { y: h + 12, opacity: 0 });
      tl.current?.kill();
      tl.current = gsap
        .timeline({ paused: true })
        .to(
          circleRef.current,
          { scale: 1.2, duration: 0.4, ease: "power2.out" },
          0,
        )
        .to(
          labelRef.current,
          { y: -(h + 8), duration: 0.4, ease: "power2.out" },
          0,
        )
        .to(
          hoverLabelRef.current,
          { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
          0,
        );
    };
    layout();
    window.addEventListener("resize", layout);
    return () => window.removeEventListener("resize", layout);
  }, []);

  return (
    <NavLink
      to={to}
      ref={pillRef}
      onMouseEnter={() => tl.current?.play()}
      onMouseLeave={() => tl.current?.reverse()}
      className={({ isActive }) =>
        `relative overflow-hidden px-5 py-2 rounded-full flex items-center justify-center transition-all duration-300 ${isActive ? "bg-[#4285F4] text-white!" : ""}`
      }
    >
      <span
        ref={circleRef}
        className="absolute left-1/2 z-0 pointer-events-none block bg-[#4285F4]"
        aria-hidden="true"
      />
      <span className="relative z-10 flex flex-col items-center overflow-hidden h-4">
        <span
          ref={labelRef}
          className={`block text-[11px] font-bold uppercase tracking-widest leading-4 transition-colors duration-300 ${isOverlayingDark ? "text-white" : "text-neutral-900 dark:text-white"}`}
        >
          {children}
        </span>
        <span
          ref={hoverLabelRef}
          className="block text-[11px] font-bold uppercase tracking-widest leading-4 text-white absolute"
        >
          {children}
        </span>
      </span>
    </NavLink>
  );
};

// ========================================================
// 3. TOP BAR
// ========================================================
const TopBar = () => (
  <div className="bg-neutral-950 text-neutral-300 py-2.5 px-6 md:px-12 flex justify-between items-center text-[10px] md:text-xs font-bold tracking-widest uppercase relative z-50">
    <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-8">
      <a
        href={`tel:${CONTACT_INFO.phone}`}
        className="flex items-center gap-2 hover:text-white transition-colors"
      >
        <Phone size={10} />
        <span>{CONTACT_INFO.phone}</span>
      </a>
      <a
        href={`mailto:${CONTACT_INFO.email}`}
        className="flex items-center gap-2 hover:text-white transition-colors"
      >
        <Mail size={10} />
        <span className="lowercase md:uppercase">{CONTACT_INFO.email}</span>
      </a>
    </div>
    <div className="flex items-center gap-3">
      <span className="bg-[#4ADE80] text-black px-2 py-0.5 rounded text-[9px] font-extrabold hidden sm:inline-block">
        INNOVATION PARTNER
      </span>
      <div className="flex items-center gap-1 bg-black/10 p-1 rounded-full border border-white/10">
        {SOCIAL_LINKS.filter((s) => s.label !== "Instagram").map((social) => (
          <a
            key={social.label}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-5 h-5 flex items-center justify-center rounded-full hover:bg-white hover:text-black transition-all"
          >
            {social.icon}
          </a>
        ))}
      </div>
    </div>
  </div>
);

// ========================================================
// 4. NAVBAR COMPONENT
// ========================================================
export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("theme") !== "light",
  );
  const location = useLocation();

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Our Products", path: "/portfolio" },
    { label: "Services", path: "/services" },
    { label: "Company", path: "/about" },
    { label: "Blog", path: "/blog" },
    { label: "Careers", path: "/careers" },
  ];

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isOverlayingDark =
    !scrolled && (isDark || location.pathname.startsWith("/services"));

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-100 flex flex-col">
        <AnimatePresence>
          {!scrolled && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden origin-top bg-[#4285F4] dark:bg-blue-900" // Added BG here to stop subpixel bleeding
            >
              <TopBar />
            </motion.div>
          )}
        </AnimatePresence>

        {/* CRITICAL FIX HERE:
          1. Always have `border-b` to prevent 1px jump.
          2. Use `bg-white/0 dark:bg-[#050505]/0` instead of `bg-transparent` to fix the white flash interpolation bug.
        */}
        <div
          className={`transition-all duration-500 w-full relative top-0 border-b ${scrolled ? "bg-white/90 dark:bg-[#050505]/90 backdrop-blur-xl py-3 border-neutral-200/50 dark:border-white/10" : "bg-white/0 dark:bg-[#050505]/0 py-6 border-transparent"}`}
        >
          <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
            <NavLink
              to="/"
              className="font-heading font-bold text-xl md:text-2xl tracking-tighter"
            >
              <span
                className={
                  isOverlayingDark
                    ? "text-white"
                    : "text-neutral-900 dark:text-white"
                }
              >
                Annapurna
              </span>
              <span className="text-[#4285F4]">Byte</span>
            </NavLink>
            <div className="hidden lg:flex items-center gap-8">
              <div
                className={`flex items-center gap-1 px-2 py-1.5 rounded-full border ${isOverlayingDark ? "bg-white/5 border-white/10" : "bg-neutral-100/50 dark:bg-white/5 border-neutral-200 dark:border-white/10"}`}
              >
                {navItems.map((item) => (
                  <CustomNavItem
                    key={item.path}
                    to={item.path}
                    isOverlayingDark={isOverlayingDark}
                  >
                    {item.label}
                  </CustomNavItem>
                ))}
              </div>
              <div className="flex items-center gap-4 pl-4 border-l border-neutral-200/20">
                <button
                  onClick={() => setIsDark(!isDark)}
                  className={
                    isOverlayingDark
                      ? "text-white"
                      : "text-neutral-600 dark:text-neutral-300"
                  }
                >
                  {isDark ? <Sun size={18} /> : <Moon size={18} />}
                </button>
                <NavLink
                  to="/contact"
                  className={`px-6 py-2.5 text-[11px] font-bold uppercase rounded-full border relative group overflow-hidden ${isOverlayingDark ? "border-white text-white" : "border-neutral-900 bg-neutral-900 text-white dark:bg-white dark:border-white dark:text-neutral-900"}`}
                >
                  <span className="relative z-10 transition-colors">
                    Let's Talk
                  </span>
                  <div className="absolute inset-0 bg-neutral-800 dark:bg-neutral-200 scale-y-0 group-hover:scale-y-100 transition-transform origin-bottom duration-500"></div>
                </NavLink>
              </div>
            </div>
            <div className="flex lg:hidden items-center gap-4">
              <button
                onClick={() => setIsDark(!isDark)}
                className={isOverlayingDark ? "text-white" : ""}
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={isOverlayingDark ? "text-white" : "dark:text-white"}
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed inset-0 bg-white dark:bg-[#0B1121] z-150 flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-12">
              <div className="font-heading font-bold text-xl">
                <span className="dark:text-white">Annapurna</span>
                <span className="text-[#4285F4]">Byte</span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 bg-neutral-100 dark:bg-white/5 rounded-full dark:text-white"
              >
                <X size={24} />
              </button>
            </div>
            <nav className="flex flex-col gap-4">
              {navItems.map((item, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={item.path}
                >
                  <NavLink
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `text-4xl font-bold flex justify-between items-center py-2 ${isActive ? "text-[#4285F4]" : "text-neutral-900 dark:text-white"}`
                    }
                  >
                    {item.label}
                    <ArrowRight size={24} className="opacity-50" />
                  </NavLink>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// ========================================================
// 5. FOOTER COMPONENT
// ========================================================
export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-neutral-900 dark:bg-[#0B1121] text-white pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-7xl font-heading font-bold">
            Have an idea?{" "}
            <span className="text-[#4285F4]">Let's build it.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-sm border-t border-white/5 pt-10">
          <div className="space-y-5">
            <div className="font-heading font-bold text-xl">
              Annapurna<span className="text-[#4285F4]">Byte</span>
            </div>
            <p className="text-neutral-400">
              Born in Nepal. Built for the World.
            </p>
            <div className="flex gap-3 pt-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center rounded-full border border-white/10 hover:bg-white hover:text-black transition-all"
                >
                  {social.footerIcon}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs">Services</h4>
            <ul className="space-y-3 text-neutral-400">
              {["Engineering", "Cloud & DevOps", "Data & AI"].map((s) => (
                <li key={s}>
                  <NavLink
                    to="/services"
                    className="hover:text-white transition-colors"
                  >
                    {s}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs">Company</h4>
            <ul className="space-y-3 text-neutral-400">
              <li>
                <NavLink
                  to="/about"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/portfolio"
                  className="hover:text-white transition-colors"
                >
                  Success Stories
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/blog"
                  className="hover:text-white transition-colors"
                >
                  Blog
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs">Address</h4>
            <address className="not-italic text-neutral-400 space-y-2">
              <p>{CONTACT_INFO.address}</p>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-white hover:text-[#4285F4] transition-colors"
              >
                {CONTACT_INFO.email}
              </a>
            </address>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between text-xs uppercase tracking-widest text-neutral-500">
          <p>© {new Date().getFullYear()} Annapurna Byte Innovations</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <NavLink to="/privacy" className="hover:text-white">
              Privacy
            </NavLink>
            <NavLink to="/terms" className="hover:text-white">
              Terms
            </NavLink>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ========================================================
// 6. MAIN LAYOUT WRAPPER
// ========================================================
export const Layout = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex flex-col min-h-screen">
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03] bg-noise"></div>
      <Navbar />
      <main className="grow pt-32 md:pt-40">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
