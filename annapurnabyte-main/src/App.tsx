/* cspell:disable */
"use client";

import React, { useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ReactLenis, useLenis } from "lenis/react";
import { gsap } from "gsap";

// Components
import { Navbar, Footer } from "./components/Layout";
import { LoadingScreen } from "./components/UI/LoadingScreen";
import { PageTransition } from "./components/UI/PageTransition";

// Pages
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Services } from "./pages/Services";
import { ServiceDetail } from "./pages/ServiceDetail";
import { Contact } from "./pages/Contact";
import { Portfolio } from "./pages/Portfolio";
import { ProductDetail } from "./pages/ProductDetail";
import { Careers } from "./pages/Careers";
import { Blog } from "./pages/Blog";
import { BlogPost } from "./pages/BlogPost";

// Admin
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute } from "./components/admin/ProtectedRoute";
import { AdminLogin } from "./pages/admin/AdminLogin";
import { AdminInquiries } from "./pages/admin/AdminInquiries";
import { AdminBlogList } from "./pages/admin/AdminBlogList";
import { AdminBlogEditor } from "./pages/admin/AdminBlogEditor";
import { AdminApplications } from "./pages/admin/AdminApplications";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const lenis = useLenis();
  const prevPathname = React.useRef(pathname);

  // 1. Disable browser scroll memory and force top on Mount
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    
    // Force immediate scroll to top on first load/hard refresh
    window.scrollTo(0, 0);
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    }
  }, [lenis]);

  // 2. Handle Route Changes
  useEffect(() => {
    if (pathname !== prevPathname.current) {
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
      prevPathname.current = pathname;
    }
  }, [pathname, lenis]);

  return null;
};

const AnimatedRoutes = () => {
  const location = useLocation();
  const lenis = useLenis();

  // 🚀 CRITICAL FIX: Tell Lenis to re-calculate page height whenever the route changes
  useEffect(() => {
    if (lenis) {
      lenis.resize();
    }
  }, [location.pathname, lenis]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <div key={location.pathname}>
        <Routes location={location}>
          <Route
            path="/"
            element={
              <PageTransition>
                <Home />
              </PageTransition>
            }
          />
          <Route
            path="/about"
            element={
              <PageTransition>
                <About />
              </PageTransition>
            }
          />
          <Route
            path="/services"
            element={
              <PageTransition>
                <Services />
              </PageTransition>
            }
          />
          <Route
            path="/services/:id"
            element={
              <PageTransition>
                <ServiceDetail />
              </PageTransition>
            }
          />
          <Route
            path="/portfolio"
            element={
              <PageTransition>
                <Portfolio />
              </PageTransition>
            }
          />
          <Route
            path="/portfolio/:id"
            element={
              <PageTransition>
                <ProductDetail />
              </PageTransition>
            }
          />
          <Route
            path="/careers"
            element={
              <PageTransition>
                <Careers />
              </PageTransition>
            }
          />
          <Route
            path="/contact"
            element={
              <PageTransition>
                <Contact />
              </PageTransition>
            }
          />
          <Route
            path="/blog"
            element={
              <PageTransition>
                <Blog />
              </PageTransition>
            }
          />
          <Route
            path="/blog/:slug"
            element={
              <PageTransition>
                <BlogPost />
              </PageTransition>
            }
          />
        </Routes>
      </div>
    </AnimatePresence>
  );
};

const PublicSite: React.FC = () => {
  const lenisOptions = {
    lerp: 0.05,
    duration: 2,
    smoothWheel: true,
    wheelMultiplier: 1.2,
    touchMultiplier: 2,
    infinite: false,
    syncTouch: true,
  };

  const lenisRef = React.useRef<any>(null);

  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  return (
    <ReactLenis root options={lenisOptions} ref={lenisRef} autoRaf={false}>
      <LoadingScreen />

      <ScrollToTop />

      <div className="relative flex flex-col min-h-screen bg-white dark:bg-[#0B1121] font-sans text-neutral-900 dark:text-neutral-100 transition-colors duration-300 overflow-x-hidden">
        <div className="bg-noise fixed inset-0 z-5 pointer-events-none opacity-20"></div>

        <Navbar />

        <main className="grow relative z-10">
          <AnimatedRoutes />
        </main>

        <Footer />
      </div>
    </ReactLenis>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AuthProvider>
        <Routes>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminInquiries />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/blog"
            element={
              <ProtectedRoute>
                <AdminBlogList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/blog/new"
            element={
              <ProtectedRoute>
                <AdminBlogEditor />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/blog/:id/edit"
            element={
              <ProtectedRoute>
                <AdminBlogEditor />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/applications"
            element={
              <ProtectedRoute>
                <AdminApplications />
              </ProtectedRoute>
            }
          />
          {/* Everything else is the public marketing site */}
          <Route path="/*" element={<PublicSite />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;