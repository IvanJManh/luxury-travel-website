import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Shield, Award, Heart, Users } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the story behind Ceylon Gate Travels - your trusted partner for luxury tailor-made tours in Sri Lanka since 2015.",
}

const values = [
  {
    icon: Heart,
    title: "Passion for Travel",
    description:
      "We don't just plan trips; we craft life-changing experiences. Our love for Sri Lanka shines through in every itinerary.",
  },
  {
    icon: Shield,
    title: "Trust & Safety",
    description:
      "Your safety and peace of mind are paramount. We're fully licensed, insured, and committed to the highest standards.",
  },
  {
    icon: Award,
    title: "Excellence in Service",
    description:
      "From your first inquiry to your safe return home, we deliver exceptional service at every touchpoint.",
  },
  {
    icon: Users,
    title: "Local Expertise",
    description:
      "Our team of local experts brings insider knowledge and authentic connections you won't find in guidebooks.",
  },
]

const stats = [
  { value: "10+", label: "Years of Excellence" },
  { value: "5,000+", label: "Happy Travelers" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "24/7", label: "Support Available" },
]

const team = [
  {
    name: "Rajitha Fernando",
    role: "Founder & Managing Director",
    bio: "With over 20 years in luxury travel, Rajitha founded Ceylon Gate to share his homeland with the world.",
  },
  {
    name: "Priya Wickramasinghe",
    role: "Head of Travel Design",
    bio: "Priya crafts bespoke itineraries that perfectly balance adventure, culture, and relaxation.",
  },
  {
    name: "Kumar Silva",
    role: "Operations Manager",
    bio: "Kumar ensures every journey runs seamlessly, coordinating our fleet and accommodation partners.",
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="absolute inset-0">
          <Image
            src="/images/about-hero.jpg"
            alt="Ceylon Gate Travels"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 container mx-auto px-6 lg:px-12 text-center">
          <span className="inline-block text-xs font-medium tracking-[0.2em] uppercase text-white/80 mb-6">
            Our Story
          </span>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-white max-w-3xl mx-auto leading-tight text-balance">
            Crafting Extraordinary Journeys Since 2015
          </h1>
          <p className="mt-6 text-lg text-white/80 max-w-2xl mx-auto">
            Ceylon Gate Travels was born from a simple belief: that travel should
            transform, inspire, and create memories that last a lifetime.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-medium mb-6">
                Your Gateway to Sri Lanka
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2015, Ceylon Gate Travels emerged from our
                  founder&apos;s deep love for his homeland and a vision to share
                  Sri Lanka&apos;s extraordinary beauty with discerning travelers
                  from around the world.
                </p>
                <p>
                  We recognized that the modern traveler seeks more than
                  cookie-cutter tours. They desire authentic experiences, personal
                  connections, and the assurance that every detail is handled with
                  care. That&apos;s exactly what we deliver.
                </p>
                <p>
                  Today, Ceylon Gate stands as one of Sri Lanka&apos;s most
                  trusted luxury travel specialists. We&apos;ve guided thousands
                  of travelers through this magnificent island, from honeymooners
                  seeking romance to adventurers craving thrills, from families
                  building memories to solo travelers finding themselves.
                </p>
              </div>
            </div>

            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/images/team.jpg"
                alt="Ceylon Gate Team"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 lg:py-20 bg-foreground">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-serif text-4xl md:text-5xl font-medium text-background">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-background/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <SectionHeading
            label="Our Values"
            title="What We Stand For"
            description="These principles guide everything we do, from the destinations we recommend to the partners we work with."
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-6 w-6 text-foreground" />
                </div>
                <h3 className="font-serif text-xl font-medium mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-24 bg-secondary">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src="/images/experiences/safari.jpg"
                  alt="Luxury Safari Experience"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="font-serif text-3xl md:text-4xl font-medium mb-6">
                Why Choose Ceylon Gate?
              </h2>
              <ul className="space-y-4">
                {[
                  "Fully licensed and insured travel operator",
                  "Handpicked premium accommodation partners",
                  "Professional English-speaking chauffeur-guides",
                  "Modern, air-conditioned luxury vehicles",
                  "24/7 on-ground support throughout your journey",
                  "Flexible booking and payment options",
                  "Competitive pricing with no hidden costs",
                  "Sustainable and responsible travel practices",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <SectionHeading
            label="Our Team"
            title="Meet the Experts"
            description="The passionate people behind your unforgettable Sri Lankan journey."
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <div className="w-32 h-32 rounded-full bg-secondary mx-auto mb-4" />
                <h3 className="font-serif text-xl font-medium">{member.name}</h3>
                <p className="text-sm text-accent mt-1">{member.role}</p>
                <p className="text-sm text-muted-foreground mt-3">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Licensing */}
      <section className="py-16 lg:py-24 bg-secondary">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-medium mb-4">
              Licensed & Trusted
            </h2>
            <p className="text-muted-foreground mb-8">
              Ceylon Gate Travels is fully registered with the Sri Lanka Tourism
              Development Authority and holds all necessary licenses to operate as
              an inbound tour operator. Your journey is protected by comprehensive
              insurance coverage.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="px-6 py-3 bg-card rounded-full text-sm font-medium">
                SLTDA Licensed
              </div>
              <div className="px-6 py-3 bg-card rounded-full text-sm font-medium">
                Fully Insured
              </div>
              <div className="px-6 py-3 bg-card rounded-full text-sm font-medium">
                IATA Member
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-medium mb-4">
            Ready to Start Planning?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Let&apos;s create your perfect Sri Lankan journey together.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/tailor-made"
              className="px-8 py-4 bg-foreground text-background rounded-full font-medium hover:bg-foreground/90 transition-colors"
            >
              Plan My Trip
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 bg-secondary text-foreground rounded-full font-medium hover:bg-secondary/80 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
