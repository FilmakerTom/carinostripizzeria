import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CookieConsentProvider } from "@/contexts/CookieConsentContext";
import Navbar from "@/components/Navbar";
import EventTopBar from "@/components/EventTopBar";
import { BirthdayEventProvider } from "@/contexts/BirthdayEventContext";
import ScrollToTop from "@/components/ScrollToTop";
import BackToTop from "@/components/BackToTop";
import CookieBanner from "@/components/CookieBanner";
import CookieButton from "@/components/CookieButton";
import CookiePreferences from "@/components/CookiePreferences";
import Index from "./pages/Index.tsx";
import MenuPage from "./pages/MenuPage.tsx";
import Bottega from "./pages/Bottega.tsx";
import ChiSiamo from "./pages/ChiSiamo.tsx";
import LaNostraStoria from "./pages/LaNostraStoria.tsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.tsx";
import CookiePolicy from "./pages/CookiePolicy.tsx";
import AdminLogin from "./pages/AdminLogin.tsx";
import AdminSeo from "./pages/AdminSeo.tsx";
import AdminChangePassword from "./pages/AdminChangePassword.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <CookieConsentProvider>
          <BirthdayEventProvider>
          <ScrollToTop />
          <EventTopBar />
          <Navbar />
          <BackToTop />
          <CookieBanner />
          <CookieButton />
          <CookiePreferences />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/la-nostra-storia" element={<LaNostraStoria />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/bottega" element={<Bottega />} />
            <Route path="/chi-siamo" element={<ChiSiamo />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/seo" element={<AdminSeo />} />
            <Route path="/admin/change-password" element={<AdminChangePassword />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </BirthdayEventProvider>
        </CookieConsentProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
