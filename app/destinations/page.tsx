import type { Metadata } from "next"
import { destinations } from "@/lib/data"
import { SectionHeading } from "@/components/section-heading"
import { DestinationCard } from "@/components/destination-card"

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "Explore Sri Lanka's most captivating destinations - from ancient kingdoms to pristine beaches, misty highlands to wildlife sanctuaries.",
}

export default function DestinationsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-secondary">
        <div className="container mx-auto px-6 lg:px-12">
          <SectionHeading
            label="Destinations"
            title="Discover the Pearl of the Indian Ocean"
            description="From ancient kingdoms steeped in history to pristine beaches kissed by the sun, explore the diverse wonders that make Sri Lanka an extraordinary destination."
          />
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {destinations.map((destination, index) => (
              <DestinationCard
                key={destination.slug}
                destination={destination}
                index={index}
                size="large"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 lg:py-24 bg-secondary">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-2xl md:text-3xl font-medium text-foreground mb-4">
              Can&apos;t Decide Where to Go?
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Let our travel experts help you craft the perfect itinerary. We&apos;ll
              combine multiple destinations based on your interests, travel style,
              and duration to create your dream Sri Lankan adventure.
            </p>
            <a
              href="/tailor-made"
              className="inline-flex px-8 py-4 bg-foreground text-background rounded-full font-medium hover:bg-foreground/90 transition-colors"
            >
              Create Your Custom Tour
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
