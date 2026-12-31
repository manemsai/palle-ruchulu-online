import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Checkout from "./pages/Checkout";
import { VegPage, NonVegPage, KaramPage, CombosPage, ReviewsPage, StoryPage, FaqPage, SearchPage } from "./pages/CategoryPages";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            <Route path="/veg-pickles" element={<VegPage />} />
            <Route path="/non-veg-pickles" element={<NonVegPage />} />
            <Route path="/karam-podi" element={<KaramPage />} />
            <Route path="/combos" element={<CombosPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/our-story" element={<StoryPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/search" element={<SearchPage />} />
          </Route>
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
