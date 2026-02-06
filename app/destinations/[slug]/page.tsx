import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Check, ArrowRight } from "lucide-react"
import { destinations, packages } from "@/lib/data"

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const destination = destinations.find((d) => d.slug === slug)

  if (!destination) {
    return {
      title: "Destination Not Found",
    }
  }

  return {
    title: destination.name,
    description: destination.shortDescription,
    openGraph: {
      title: `${destination.name} | Ceylon Gate Travels`,
      description: destination.shortDescription,
      images: [destination.images[0] || "/images/hero.jpg"],
    },
  }
}

export function generateStaticParams() {
  return destinations.map((destination) => ({
    slug: destination.slug,
  }))
}

export default async function DestinationDetailPage({ params }: PageProps) {
  const { slug } = await params
  const destination = destinations.find((d) => d.slug === slug)

  if (!destination) {
    notFound()
  }

  // Find packages that include this destination
  const relatedPackages = packages.filter((pkg) =>
    pkg.locations.some(
      (loc) => loc.toLowerCase() === destination.name.toLowerCase()
    )
  )

  // Find adjacent destinations for navigation
  const currentIndex = destinations.findIndex((d) => d.slug === slug)
  const prevDestination = destinations[currentIndex - 1]
  const nextDestination = destinations[currentIndex + 1]

  return (
    <>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px]">
        <Image
          src={destination.images[0] || "/images/placeholder.jpg"}
          alt={destination.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

        {/* Back Button */}
        <Link
          href="/destinations"
          className="absolute top-28 left-6 lg:left-12 z-10 flex items-center gap-2 text-white/90 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="text-sm">All Destinations</span>
        </Link>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-12">
          <div className="container mx-auto">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl font-medium text-white">
              {destination.name}
            </h1>
            <p className="mt-4 text-lg text-white/80 max-w-2xl">
              {destination.shortDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Left Column */}
            <div className="lg:col-span-2">
              {/* Highlights */}
              <div>
                <h2 className="font-serif text-2xl font-medium mb-6">
                  Highlights
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {destination.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="h-3 w-3 text-accent" />
                      </div>
                      <span className="text-foreground">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="mt-12">
                <h2 className="font-serif text-2xl font-medium mb-4">
                  About {destination.name}
                </h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-muted-foreground leading-relaxed">
                    {destination.name} is one of Sri Lanka&apos;s most beloved
                    destinations, offering visitors a unique blend of natural
                    beauty, cultural heritage, and authentic experiences. Whether
                    you&apos;re seeking adventure, relaxation, or cultural
                    immersion, {destination.name} has something special to offer
                    every traveler.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    Our expert guides will take you beyond the typical tourist
                    trails, revealing hidden gems and local secrets that make
                    your visit truly memorable. From sunrise experiences to
                    intimate cultural encounters, we ensure you connect deeply
                    with this remarkable destination.
                  </p>
                </div>
              </div>

              {/* Best Time to Visit */}
              <div className="mt-12 p-6 bg-secondary rounded-2xl">
                <h3 className="font-serif text-xl font-medium mb-3">
                  Best Time to Visit
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {destination.name} can be visited year-round, but the best
                  conditions are typically from December to April when the weather
                  is dry and pleasant. Our travel experts can help you plan the
                  perfect timing for your visit based on your specific interests
                  and activities.
                </p>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-1">
              {/* CTA Card */}
              <div className="bg-card rounded-2xl p-6 lg:p-8 shadow-sm border border-border mb-8">
                <h3 className="font-serif text-xl font-medium mb-2">
                  Visit {destination.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Include {destination.name} in your custom Sri Lankan journey.
                </p>
                <Link
                  href="/tailor-made"
                  className="block w-full py-4 bg-foreground text-background rounded-full font-medium text-center hover:bg-foreground/90 transition-colors"
                >
                  Plan Your Trip
                </Link>
              </div>

              {/* Related Packages */}
              {relatedPackages.length > 0 && (
                <div className="bg-secondary rounded-2xl p-6 lg:p-8">
                  <h3 className="font-serif text-lg font-medium mb-4">
                    Packages Including {destination.name}
                  </h3>
                  <div className="space-y-4">
                    {relatedPackages.slice(0, 3).map((pkg) => (
                      <Link
                        key={pkg.slug}
                        href={`/packages/${pkg.slug}`}
                        className="block p-4 bg-card rounded-xl hover:shadow-md transition-shadow"
                      >
                        <h4 className="font-medium text-foreground">
                          {pkg.title}
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {pkg.days} Days • From ${pkg.priceFrom.toLocaleString()}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-12 border-t border-border">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center">
            {prevDestination ? (
              <Link
                href={`/destinations/${prevDestination.slug}`}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="text-sm">{prevDestination.name}</span>
              </Link>
            ) : (
              <div />
            )}

            {nextDestination ? (
              <Link
                href={`/destinations/${nextDestination.slug}`}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <span className="text-sm">{nextDestination.name}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </section>
    </>
  )
}
