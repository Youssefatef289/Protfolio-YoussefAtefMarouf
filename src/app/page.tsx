import React from "react";
import { Ticker } from "@/components/landing/Ticker";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { TrustedBy } from "@/components/landing/TrustedBy";
import { Services } from "@/components/landing/Services";
import { CaseStudies } from "@/components/landing/CaseStudies";
import { CtaBand } from "@/components/landing/CtaBand";
import { Packages } from "@/components/landing/Packages";
import { Testimonials } from "@/components/landing/Testimonials";
import { ContentGrid } from "@/components/landing/ContentGrid";
import { About } from "@/components/landing/About";
import { Footer } from "@/components/landing/Footer";
import { FloatingContact } from "@/components/landing/FloatingContact";
import { ProjectModalProvider } from "@/components/projects/ProjectModalContext";

export default function Home() {
  return (
    <ProjectModalProvider>
      <Ticker />
      <Header />
      <main>
        <Hero />
        <TrustedBy />
        <Services />
        <CaseStudies />
        <CtaBand />
        <Packages />
        <Testimonials />
        <ContentGrid />
        <About />
      </main>
      <Footer />
      <FloatingContact />
    </ProjectModalProvider>
  );
}
