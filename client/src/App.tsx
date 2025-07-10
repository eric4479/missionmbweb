import { Switch, Route } from "wouter";
import Home from "@/pages/Home";
import Products from "@/pages/Products";
import ConfiguratorPage from "@/pages/ConfiguratorPage";
import GalleryPage from "@/pages/GalleryPage";
import FAQPage from "@/pages/FAQPage";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import AdminContactsPage from "@/pages/AdminContactsPage";

import NotFound from "@/pages/not-found";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import Accessibility from "@/pages/Accessibility";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow flex flex-col">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/products" component={Products} />
          <Route path="/configurator" component={ConfiguratorPage} />
          <Route path="/gallery" component={GalleryPage} />
          <Route path="/faq" component={FAQPage} />
          <Route path="/about" component={AboutPage} />
          <Route path="/contact" component={ContactPage} />
          <Route path="/admin/contacts" component={AdminContactsPage} />

          <Route path="/privacy-policy" component={PrivacyPolicy} />
          <Route path="/accessibility" component={Accessibility} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;