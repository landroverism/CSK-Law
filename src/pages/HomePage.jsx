import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { SiteSeo } from "../blog/BlogSeo";
import { SITE_URL } from "../blog/siteConfig";
import { FIRM } from "../data/firm";
import { scrollToSection } from "../lib/scroll";
import Hero from "../home/Hero";
import Credibility from "../home/Credibility";
import About from "../home/About";
import Practice from "../home/Practice";
import Team from "../home/Team";
import WhyUs from "../home/WhyUs";
import Contact from "../home/Contact";

const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: FIRM.name,
  alternateName: FIRM.short,
  url: SITE_URL,
  telephone: FIRM.phone.replace(/\s/g, ""),
  email: FIRM.email,
  foundingDate: String(FIRM.founded),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kirima House, Moktar Daddah Street",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  areaServed: ["Kenya", "East Africa"],
};

export default function HomePage() {
  const { hash, key } = useLocation();

  useEffect(() => {
    if (!hash) return undefined;
    const id = hash.replace("#", "");
    const t = window.setTimeout(() => scrollToSection(id), 100);
    return () => window.clearTimeout(t);
  }, [hash, key]);

  return (
    <>
      <SiteSeo
        title="Kipkemoi Advocates | Nairobi Law Firm"
        description="Collins Kipkemoi Sang & Company Advocates — a full-service law firm in Nairobi, Kenya offering litigation, conveyancing, corporate law, and more."
        path="/"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(ORG_JSON_LD)}</script>
      </Helmet>
      <Hero />
      <Credibility />
      <About />
      <Practice />
      <Team />
      <WhyUs />
      <Contact />
    </>
  );
}
