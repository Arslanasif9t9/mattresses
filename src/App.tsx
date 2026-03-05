import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import Home from "./pages/Home";
import Mattresses from "./pages/Mattresses";
import BoxSprings from "./pages/BoxSprings";
import BedFrames from "./pages/BedFrames";
import ProductDetail from "./pages/ProductDetail";
import SleepQuiz from "./pages/SleepQuiz";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/mattresses" element={<Mattresses />} />
            <Route path="/box-springs" element={<BoxSprings />} />
            <Route path="/bed-frames" element={<BedFrames />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/sleep-quiz" element={<SleepQuiz />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
