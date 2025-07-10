
import React from "react";
import { Route, Switch } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import GalleryPage from "./pages/GalleryPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import FAQPage from "./pages/FAQPage";
import CommercialBuildings from "./pages/CommercialBuildings";
import MetalGarages from "./pages/MetalGarages";
import AgriculturalBarns from "./pages/AgriculturalBarns";
import Carports from "./pages/Carports";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Accessibility from "./pages/Accessibility";
import TermsOfService from "./pages/TermsOfService";
import NotFound from "./pages/not-found";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow flex flex-col">
            <Switch>
              <Route path="/" component={Home} />
              <Route path="/products" component={Products} />
              <Route path="/about" component={AboutPage} />
              <Route path="/gallery" component={GalleryPage} />
              <Route path="/faq" component={FAQPage} />
              <Route path="/commercial-buildings" component={CommercialBuildings} />
              <Route path="/metal-garages" component={MetalGarages} />
              <Route path="/agricultural-barns" component={AgriculturalBarns} />
              <Route path="/carports" component={Carports} />
              <Route path="/contact" component={ContactPage} />
              <Route path="/privacy-policy" component={PrivacyPolicy} />
              <Route path="/accessibility" component={Accessibility} />
              <Route path="/terms" component={TermsOfService} />
              <Route component={NotFound} />
            </Switch>
          </main>
          <Footer />
          <BackToTop />
          <Toaster />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
