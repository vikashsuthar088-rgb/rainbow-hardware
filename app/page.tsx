import { LinkButton, SectionLabel } from '@/components/link-button'

// Replace this with your actual Google Drive catalogue link.
const CATALOGUE_URL = '#'

export default function Page() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center px-5 py-10">
      {/* Brand header */}
      <header className="flex w-full flex-col items-center text-center">
        <div className="rainbow-border glass-card flex h-24 w-24 items-center justify-center rounded-[1.75rem] text-4xl">
          <span aria-hidden="true">🌈</span>
        </div>
        <h1 className="mt-6 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
          <span className="rainbow-text">RAINBOW HARDWARE</span>
        </h1>
        <p className="mt-2 text-pretty text-sm text-muted-foreground">
          Your Partner of Quality Homes
          <span className="mx-2 text-foreground/30">|</span>
          <span className="font-medium text-foreground/80">RBH 2026</span>
        </p>
      </header>

      {/* Links */}
      <nav aria-label="Rainbow Hardware links" className="mt-8 w-full">
        <div className="rainbow-border glass-card flex w-full flex-col gap-3 rounded-[2rem] p-4">
          <SectionLabel>Catalogue &amp; Orders</SectionLabel>

          <LinkButton
            href={CATALOGUE_URL}
            external
            emoji="📖"
            title="Download RBH Catalogue 2026"
            subtitle="PDF · Full product range"
            accent="linear-gradient(180deg, oklch(0.7 0.2 25), oklch(0.5 0.2 25))"
          />

          <LinkButton
            href="https://wa.me/917338908206?text=Hi%20Rainbow%20Hardware,%20I%20want%20to%20enquire%20about%20hardware%20products."
            external
            emoji="💬"
            title="Chat & Order on WhatsApp"
            subtitle="+91 73389 08206"
            accent="linear-gradient(180deg, oklch(0.78 0.17 150), oklch(0.55 0.17 150))"
          />

          <LinkButton
            href="tel:+917338908206"
            emoji="📞"
            title="Call Store Now"
            subtitle="+91 73389 08206"
            accent="linear-gradient(180deg, oklch(0.75 0.16 230), oklch(0.52 0.18 250))"
          />

          <SectionLabel>Visit Us</SectionLabel>

          <LinkButton
            href="https://maps.app.goo.gl/bt2wMj3LxH5rzFnCA"
            external
            emoji="📍"
            title="Visit Store Location"
            subtitle="Open in Google Maps"
            accent="linear-gradient(180deg, oklch(0.8 0.18 90), oklch(0.58 0.18 70))"
          />

          <SectionLabel>Follow Us</SectionLabel>

          <LinkButton
            href="https://www.instagram.com/rainbow_hardware"
            external
            emoji="📸"
            title="Main Store"
            subtitle="@rainbow_hardware"
            accent="linear-gradient(180deg, oklch(0.7 0.2 350), oklch(0.55 0.2 300))"
          />

          <LinkButton
            href="https://www.instagram.com/rainbow_interior_solutions"
            external
            emoji="🏠"
            title="Interior Solutions"
            subtitle="@rainbow_interior_solutions"
            accent="linear-gradient(180deg, oklch(0.72 0.18 320), oklch(0.55 0.2 280))"
          />

          <LinkButton
            href="https://www.instagram.com/rainbow_hardware_rbh"
            external
            emoji="🛠️"
            title="Hardware Gallery"
            subtitle="@rainbow_hardware_rbh"
            accent="linear-gradient(180deg, oklch(0.7 0.2 30), oklch(0.55 0.2 340))"
          />
        </div>
      </nav>

      <footer className="mt-8 pb-4 text-center text-xs text-muted-foreground">
        © 2026 Rainbow Hardware (RBH). All rights reserved.
      </footer>
    </main>
  )
}
