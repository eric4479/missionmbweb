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
import OrlandoPage from "@/pages/OrlandoPage";
import TampaPage from "@/pages/TampaPage";
import JacksonvillePage from "@/pages/JacksonvillePage";
import NotFound from "@/pages/not-found";
import { queryClient } from "@/lib/queryClient";
import { Suspense, lazy, useEffect } from "react";
import WebVitalsReporter from "@/components/WebVitalsReporter";
import PerformanceOptimizer from "@/components/PerformanceOptimizer";
import CriticalCSS from "@/components/CriticalCSS";
import WebVitalsOptimizer from "@/components/WebVitalsOptimizer";
import CriticalResourcePreloader from "@/components/CriticalResourcePreloader";
import MobilePerformanceOptimizer from "@/components/MobilePerformanceOptimizer";
import { initGA, useAnalytics } from "@/hooks/use-analytics";
import AdvancedSEOOptimizer from "@/components/AdvancedSEOOptimizer";
import SocialProofBanner from "@/components/SocialProofBanner";
import ConversionOptimizer from "@/components/ConversionOptimizer";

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

function Router() {
  // Track page views when routes change
  useAnalytics();
  
  return (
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
          <Route path="/orlando" component={OrlandoPage} />
          <Route path="/tampa" component={TampaPage} />
          <Route path="/jacksonville" component={JacksonvillePage} />
          <Route path="/admin/contacts" component={AdminContactsPage} />
          <Route component={NotFound} />
        </Switch>
      </Suspense>
  );
}

function App() {
  // Initialize Google Analytics when app loads
  useEffect(() => {
    if (import.meta.env.VITE_GA_MEASUREMENT_ID) {
      initGA();
    }
  }, []);

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <WebVitalsOptimizer>
          <CriticalCSS />
          <CriticalResourcePreloader />
          <MobilePerformanceOptimizer />
          <WebVitalsReporter />
          <PerformanceOptimizer />
          <TooltipProvider>
          <AdvancedSEOOptimizer />
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <SocialProofBanner />
            <main className="flex-1">
              <Router />
            </main>
              <Footer />
              <BackToTop />
              <FloatingCTA />
              <ConversionOptimizer />
              <Toaster />
            </div>
          </TooltipProvider>
        </WebVitalsOptimizer>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;