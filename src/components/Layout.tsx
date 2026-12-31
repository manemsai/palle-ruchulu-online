import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { MobileBottomBar } from "@/components/Sections";

export const usePageMeta = (title: string, description: string, path: string) => {
  useEffect(() => {
    document.title = title;
    const set = (sel: string, attr: string, val: string) => { const el = document.querySelector(sel); if (el) el.setAttribute(attr, val); };
    set('meta[name="description"]', "content", description);
    set('link[rel="canonical"]', "href", `https://www.palleruchulu.in${path}`);
    set('meta[property="og:title"]', "content", title);
    set('meta[property="og:description"]', "content", description);
    set('meta[property="og:url"]', "content", `https://www.palleruchulu.in${path}`);
  }, [title, description, path]);
};

const Layout = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0 }); }, [pathname]);
  return (
    <div className="min-h-screen pb-16 md:pb-0">
      <Navigation />
      <main><Outlet /></main>
      <Footer />
      <WhatsAppFloat />
      <MobileBottomBar />
    </div>
  );
};
export default Layout;
