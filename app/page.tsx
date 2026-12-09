import Hero from "@/components/Hero"
import Navbar from "@/components/navbar"

import { Button } from "@/components/ui/button"

export default function Page() {
  return (
     <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
    </main>
  )
}
