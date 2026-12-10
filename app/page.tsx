import GrowthPlatform from "@/components/GrowthPlatform"
import Hero from "@/components/Hero"
import HowItWorks from "@/components/HowItWorks"
import Navbar from "@/components/navbar"
import Payments from "@/components/Payments"
import PlatformStats from "@/components/PlatformStats"
import Services from "@/components/Services"

import { Button } from "@/components/ui/button"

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
    </main>
  )
}
