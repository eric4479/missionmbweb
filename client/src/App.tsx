import React from "react";
import { Switch, Route } from "wouter";
import Home from "@/pages/Home";
import Products from "@/pages/Products";
import ConfiguratorPage from "@/pages/ConfiguratorPage";
import GalleryPage from "@/pages/GalleryPage";
import FAQPage from "@/pages/FAQPage";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import Accessibility from "@/pages/Accessibility";
import AdminContactsPage from "@/pages/AdminContactsPage";
import CommercialBuildings from "@/pages/CommercialBuildings";
import MetalGarages from "@/pages/MetalGarages";
import AgriculturalBarns from "@/pages/AgriculturalBarns";
import Carports from "@/pages/Carports";
import NotFoundPage from "@/pages/not-found";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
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
          <Route path="/commercial-buildings" component={CommercialBuildings} />
          <Route path="/metal-garages" component={MetalGarages} />
          <Route path="/agricultural-barns" component={AgriculturalBarns} />
          <Route path="/carports" component={Carports} />
          <Route path="/contact" component={ContactPage} />
          <Route path="/privacy" component={PrivacyPolicy} />
          <Route path="/accessibility" component={Accessibility} />
          <Route path="/configurator" component={ConfiguratorPage} />
          <Route path="/admin/contacts" component={AdminContactsPage} />
          <Route component={NotFoundPage} />
        </Switch>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;