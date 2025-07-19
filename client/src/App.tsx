import { Route, Switch } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// Using react-helmet instead of react-helmet-async to avoid dependency conflicts
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "@/components/ErrorBoundary";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import FloatingCTA from "@/components/FloatingCTA";
import Home from "@/pages/Home";
import Products from "@/pages/Products";
import GalleryPage from "@/pages/GalleryPage";
import FAQPage from "@/pages/FAQPage";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import CarportsPage from "@/pages/CarportsPage";
import MetalGaragesPage from "@/pages/MetalGaragesPage";
import AgriculturalBarnsPage from "@/pages/AgriculturalBarnsPage";
import CommercialBuildingsPage from "@/pages/CommercialBuildingsPage";
import ConfiguratorPage from "@/pages/ConfiguratorPage";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfService from "@/pages/TermsOfService";
import Accessibility from "@/pages/Accessibility";
import AdminContactsPage from "@/pages/AdminContactsPage";
import NotFound from "@/pages/not-found";
import { queryClient } from "@/lib/queryClient";
import { Suspense, lazy } from "react";
import WebVitalsReporter from "@/components/WebVitalsReporter";
import PerformanceOptimizer from "@/components/PerformanceOptimizer";
import CriticalCSS from "@/components/CriticalCSS";

import "./index.css";

// Performance monitoring
if (typeof window !== 'undefined' && 'performance' in window) {
  window.addEventListener('load', () => {
    // Monitor Core Web Vitals
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.entryType === 'measure') {
          console.log(`${entry.name}: ${entry.duration}ms`);
        }
      }
    });
    observer.observe({ entryTypes: ['measure'] });
  });
}

// Loading component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
  </div>
);

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <CriticalCSS />
        <WebVitalsReporter />
        <PerformanceOptimizer />
        <TooltipProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">
              <Suspense fallback={<LoadingSpinner />}>
                <Switch>
                    <Route path="/" component={Home} />
                    <Route path="/products" component={Products} />
                    <Route path="/gallery" component={GalleryPage} />
                    <Route path="/faq" component={FAQPage} />
                    <Route path="/about" component={AboutPage} />
                    <Route path="/contact" component={ContactPage} />
                    <Route path="/carports" component={CarportsPage} />
                    <Route path="/metal-garages" component={MetalGaragesPage} />
                    <Route path="/agricultural-barns" component={AgriculturalBarnsPage} />
                    <Route path="/commercial-buildings" component={CommercialBuildingsPage} />
                    <Route path="/configurator" component={ConfiguratorPage} />
                    <Route path="/privacy-policy" component={PrivacyPolicy} />
                    <Route path="/terms-of-service" component={TermsOfService} />
                    <Route path="/accessibility" component={Accessibility} />
                    <Route path="/admin/contacts" component={AdminContactsPage} />
                    <Route component={NotFound} />
                  </Switch>
                </Suspense>
              </main>
              <Footer />
              <BackToTop />
              <FloatingCTA />
              <Toaster />
            </div>
          </TooltipProvider>
        </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;