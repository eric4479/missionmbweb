import React from "react";
import { Route, Switch } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { queryClient } from "@/lib/queryClient";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

import Home from "@/pages/Home";
import Products from "@/pages/Products";
import ConfiguratorPage from "@/pages/ConfiguratorPage";
import GalleryPage from "@/pages/GalleryPage";
import FAQPage from "@/pages/FAQPage";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import AdminContactsPage from "@/pages/AdminContactsPage";

import NotFound from "@/pages/not-found";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import Accessibility from "@/pages/Accessibility";
import { lazy } from "react";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow flex flex-col">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/products" component={Products} />
          <Route path="/about" component={AboutPage} />
          <Route path="/gallery" component={GalleryPage} />
          <Route path="/faq" component={FAQPage} />
          <Route path="/commercial-buildings" component={lazy(() => import("@/pages/CommercialBuildingsPage"))} />
          <Route path="/metal-garages" component={lazy(() => import("@/pages/MetalGaragesPage"))} />
          <Route path="/agricultural-barns" component={lazy(() => import("@/pages/AgriculturalBarnsPage"))} />
          <Route path="/carports" component={lazy(() => import("@/pages/CarportsPage"))} />
          <Route path="/contact" component={ContactPage} />
          <Route path="/privacy" component={PrivacyPolicy} />
          <Route path="/privacy-policy" component={PrivacyPolicy} />
          <Route path="/terms-of-service" component={lazy(() => import("@/pages/TermsOfService"))} />
          <Route path="/accessibility" component={Accessibility} />
          <Route path="/configurator" component={ConfiguratorPage} />
          <Route path="/admin/contacts" component={AdminContactsPage} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;