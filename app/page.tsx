import AboutStory from "@/components/AboutStory"
import Advantages from "@/components/Advantages"
import { AffiliateCta } from "@/components/affiliate-cta"
import Blog from "@/components/Blog"
import { FaqSection } from "@/components/faq-section"
import Footer from "@/components/Footer"
import GrowthPlatform from "@/components/GrowthPlatform"
import Hero from "@/components/Hero"
import HowItWorks from "@/components/HowItWorks"
import { KeyFeatures } from "@/components/key-features"
import Navbar from "@/components/navbar"
import Payments from "@/components/Payments"
import PlatformStats from "@/components/PlatformStats"
import Services from "@/components/Services"
import Testimonials from "@/components/Testimonials"
import { WhoCanBenefit } from "@/components/who-can-benefit"
import { WhyChooseUs } from "@/components/why-choose-us"

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <GrowthPlatform />
      <PlatformStats />
      <Services />
      <HowItWorks />
      <Payments />
      <AboutStory />
      <Advantages />
      <WhoCanBenefit />
      <AffiliateCta />
      <WhyChooseUs />
      <KeyFeatures />
      <Testimonials />
      <FaqSection />
      <Blog />
      <Footer />
    </main>
  )
}
