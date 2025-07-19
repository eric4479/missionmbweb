import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import PerformanceMonitor from "@/components/PerformanceMonitor";
import WebVitalsReporter from "@/components/WebVitalsReporter";
import WebVitalsOptimizer from "@/components/WebVitalsOptimizer";

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <PerformanceMonitor />
      <WebVitalsReporter />
      <WebVitalsOptimizer />
      <App />
      <Toaster />
    </TooltipProvider>
  </QueryClientProvider>
);
