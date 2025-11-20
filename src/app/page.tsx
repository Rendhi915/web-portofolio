import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

// Dynamic import untuk komponen yang tidak terlihat di viewport awal
const About = dynamic(() => import("@/components/About"), {
  loading: () => <div className="section-padding bg-white dark:bg-neutral-900" />
});

const Projects = dynamic(() => import("@/components/Projects"), {
  loading: () => <div className="section-padding bg-neutral-50 dark:bg-neutral-950" />
});

const Resume = dynamic(() => import("@/components/Resume"), {
  loading: () => <div className="section-padding bg-white dark:bg-neutral-900" />
});

const Contact = dynamic(() => import("@/components/Contact"), {
  loading: () => <div className="section-padding bg-neutral-50 dark:bg-neutral-950" />
});

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Resume />
      <Contact />
    </main>
  );
}
