import Background from "@/components/background/Background";
import Hero from "@/components/hero/Hero";
import Projects from "@/components/projects/Projects";
import About from "@/components/about/About";
import Contact from "@/components/contact/Contact";
import Nav from "@/components/nav/Nav";
import { SITE_URL } from "@/lib/site";

// Structured data so search engines can show a proper profile card
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Oleh Shynkaryk",
  url: SITE_URL,
  jobTitle: "Computer Science student, AI & Software Development",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Vienna",
    addressCountry: "AT",
  },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Vienna" },
  knowsAbout: [
    "LLM agents",
    "RAG",
    "LLM evaluation",
    "Python",
    "FastAPI",
    "Application security",
  ],
  sameAs: [
    "https://github.com/olegicks",
    "https://www.linkedin.com/in/oleh-shynkaryk-090134283/",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <Background />
      <main id="top">
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      {/* Rendered last so it measures sections after their pins exist */}
      <Nav />
    </>
  );
}
