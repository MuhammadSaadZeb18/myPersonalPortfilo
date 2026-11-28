"use client";
import { usePathname } from "next/navigation";
import Header from "@/app/components/Header/Header";
import HeaderProjects from "@/app/components/Header/HeaderProjects";
import Footer from "@/app/components/footer/Footer";
import { Background } from "@/app/components/common/LightRays";
import FloatingContactButtons from "@/app/components/common/FloatingContactButtons";

export default function PortfolioChrome({ children }) {
  const pathname = usePathname();
  return <>
    <Background />
    {pathname === "/projects" ? <HeaderProjects /> : <Header />}
    {children}
    <FloatingContactButtons />
    <Footer />
  </>;
}
