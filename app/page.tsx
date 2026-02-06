"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Car, Hotel, HeadphonesIcon, Route } from "lucide-react"
import {
  packages,
  destinations,
  testimonials,
  experiences,
  trustFeatures,
} from "@/lib/data"
import { SectionHeading } from "@/components/section-heading"
import { PackageCard } from "@/components/package-card"
import { DestinationCard } from "@/components/destination-card"
import { TestimonialCard } from "@/components/testimonial-card"

const trustIcons = [Car, Hotel, HeadphonesIcon, Route]

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero.jpg"
            alt="Stunning Sri Lanka landscape"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block text-xs font-medium tracking-[0.3em] uppercase text-white/80 mb-6">
              Welcome to Sri Lanka
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium text-white max-w-4xl mx-auto leading-tight text-balance"
          >
            Luxury Tailor-Made Tours in Sri Lanka
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-6 text-lg md:text-xl text-white/90 max-w-2xl mx-auto"
          >
            Experience the Pearl of the Indian Ocean with bespoke journeys
            crafted for the discerning traveler
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/tailor-made"
              className="px-8 py-4 bg-white text-foreground rounded-full font-medium hover:bg-white/90 transition-colors"
            >
              Plan My Trip
            </Link>
            <Link
              href="/packages"
              className="px-8 py-4 bg-white/10 text-white rounded-full font-medium backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors"
            >
              View Packages
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
            className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-2"
          >
            <div className="w-1 h-2 bg-white/80 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Trust Strip */}
      <section className="bg-foreground py-12 lg:py-16">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {trustFeatures.map((feature, index) => {
              const Icon = trustIcons[index]
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <Icon className="h-8 w-8 mx-auto text-background/80 mb-4" />
                  <h3 className="font-serif text-lg font-medium text-background">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-background/60">
                    {feature.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Signature Experiences */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <SectionHeading
            label="Signature Experiences"
            title="Moments That Define Your Journey"
            description="Curated experiences that showcase the very best of Sri Lanka, from ancient wonders to natural splendor."
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {experiences.map((experience, index) => (
              <motion.div
                key={experience.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl aspect-[4/5]"
              >
                <Image
                  src={experience.image || "/placeholder.svg"}
                  alt={experience.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <h3 className="font-serif text-xl font-medium text-white">
                    {experience.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/80 line-clamp-2">
                    {experience.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="py-20 lg:py-32 bg-secondary">
        <div className="container mx-auto px-6 lg:px-12">
          <SectionHeading
            label="Our Packages"
            title="Curated Journeys for Every Traveler"
            description="Each itinerary is thoughtfully designed to reveal Sri Lanka's diverse wonders."
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.filter((p) => p.featured).map((pkg, index) => (
              <PackageCard key={pkg.slug} pkg={pkg} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:gap-3 transition-all"
            >
              <span>View All Packages</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Destinations Preview */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <SectionHeading
            label="Destinations"
            title="Discover Sri Lanka"
            description="From ancient kingdoms to pristine beaches, explore the island's most captivating destinations."
          />

          <div className="mt-16 grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {destinations.map((destination, index) => (
              <DestinationCard
                key={destination.slug}
                destination={destination}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-32 bg-secondary">
        <div className="container mx-auto px-6 lg:px-12">
          <SectionHeading
            label="Testimonials"
            title="Stories From Our Travelers"
            description="Discover why discerning travelers choose Ceylon Gate for their Sri Lankan adventures."
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.slice(0, 6).map((testimonial, index) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative py-32 lg:py-48">
        <div className="absolute inset-0">
          <Image
            src="/images/destinations/sigiriya-1.jpg"
            alt="Begin your journey"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 container mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-xs font-medium tracking-[0.3em] uppercase text-white/80 mb-6">
              Begin Your Journey
            </span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-medium text-white max-w-3xl mx-auto leading-tight text-balance">
              Ready to Experience Sri Lanka?
            </h2>
            <p className="mt-6 text-lg text-white/80 max-w-xl mx-auto">
              Let us craft your perfect journey through the Pearl of the Indian
              Ocean.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/tailor-made"
                className="px-8 py-4 bg-white text-foreground rounded-full font-medium hover:bg-white/90 transition-colors"
              >
                Plan My Trip
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-white/10 text-white rounded-full font-medium backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
