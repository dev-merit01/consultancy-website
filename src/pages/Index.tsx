import Layout from "@/components/layout/Layout";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";
import SEO from "@/components/common/SEO";

const Index = () => {
  return (
    <Layout>
      <SEO
        title="Home"
        description="Transform your business with Apex - innovative solutions for growth, efficiency, and success. Trusted by 500+ companies worldwide."
        keywords="business solutions, digital transformation, consulting, technology, innovation, enterprise software"
      />
      <Hero />
      <Features />
      <Stats />
      <Testimonials />
      <FAQ />
      <CTA />
    </Layout>
  );
};

export default Index;
