"use client"

import React from "react"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Clock,
  MapPin,
  Check,
  X,
  ChevronDown,
  ArrowLeft,
  Map,
} from "lucide-react"
import type { Package } from "@/lib/data"
import { cn } from "@/lib/utils"

interface PackageDetailClientProps {
  pkg: Package
}

const includes = [
  "Private air-conditioned vehicle",
  "Professional English-speaking chauffeur",
  "All entrance fees to sites mentioned",
  "Accommodation as per itinerary",
  "Daily breakfast",
  "24/7 on-ground support",
]

const excludes = [
  "International flights",
  "Travel insurance",
  "Personal expenses",
  "Tips and gratuities",
  "Meals not mentioned",
  "Visa fees",
]

export function PackageDetailClient({ pkg }: PackageDetailClientProps) {
  const [activeDay, setActiveDay] = useState<number | null>(0)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    packageName: pkg.title,
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, this would send to an API
    setIsSubmitted(true)
  }

  return (
    <>
      {/* Hero Gallery */}
      <section className="relative h-[60vh] min-h-[500px]">
        <Image
          src={pkg.images[0] || "/images/placeholder.jpg"}
          alt={pkg.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

        {/* Back Button */}
        <Link
          href="/packages"
          className="absolute top-28 left-6 lg:left-12 z-10 flex items-center gap-2 text-white/90 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="text-sm">Back to Packages</span>
        </Link>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-12">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-sm text-white">
                  <Clock className="h-4 w-4" />
                  {pkg.days} Days
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-sm text-white capitalize">
                  {pkg.style}
                </span>
              </div>

              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-white">
                {pkg.title}
              </h1>

              <div className="mt-4 flex items-center gap-2 text-white/80">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">{pkg.locations.join(" • ")}</span>
              </div>

              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-white/60 text-sm">From</span>
                <span className="font-serif text-3xl text-white">
                  ${pkg.priceFrom.toLocaleString()}
                </span>
                <span className="text-white/60 text-sm">per person</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-16">
              {/* Overview */}
              <div>
                <h2 className="font-serif text-2xl font-medium mb-4">
                  Overview
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {pkg.shortDescription}
                </p>

                {/* Highlights */}
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {pkg.highlights.map((highlight, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="h-3 w-3 text-accent" />
                      </div>
                      <span className="text-sm text-foreground">{highlight}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Itinerary */}
              <div>
                <h2 className="font-serif text-2xl font-medium mb-6">
                  Day-by-Day Itinerary
                </h2>

                <div className="space-y-4">
                  {pkg.itinerary.map((day, index) => (
                    <motion.div
                      key={day.day}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="border border-border rounded-xl overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setActiveDay(activeDay === index ? null : index)
                        }
                        className="w-full flex items-center justify-between p-4 lg:p-6 hover:bg-secondary/50 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <span className="w-10 h-10 rounded-full bg-foreground text-background flex items-center justify-center text-sm font-medium">
                            {day.day}
                          </span>
                          <span className="font-medium text-foreground text-left">
                            {day.title}
                          </span>
                        </div>
                        <ChevronDown
                          className={cn(
                            "h-5 w-5 text-muted-foreground transition-transform",
                            activeDay === index && "rotate-180"
                          )}
                        />
                      </button>

                      <AnimatePresence>
                        {activeDay === index && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="p-4 lg:p-6 pt-0 lg:pt-0">
                              <p className="text-muted-foreground leading-relaxed ml-14">
                                {day.details}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Includes/Excludes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-serif text-xl font-medium mb-4">
                    What&apos;s Included
                  </h3>
                  <ul className="space-y-3">
                    {includes.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                        <span className="text-sm text-muted-foreground">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-medium mb-4">
                    What&apos;s Not Included
                  </h3>
                  <ul className="space-y-3">
                    {excludes.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <X className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                        <span className="text-sm text-muted-foreground">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Map Placeholder */}
              <div>
                <h2 className="font-serif text-2xl font-medium mb-6">
                  Route Map
                </h2>
                <div className="aspect-video bg-secondary rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <Map className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Interactive map coming soon
                    </p>
                    <p className="text-sm text-muted-foreground/60 mt-1">
                      {pkg.locations.join(" → ")}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Inquiry Form */}
            <div className="lg:col-span-1">
              <div className="sticky top-32">
                <div className="bg-card rounded-2xl p-6 lg:p-8 shadow-sm border border-border">
                  <h3 className="font-serif text-xl font-medium mb-2">
                    Inquire About This Package
                  </h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    Fill in the form below and we&apos;ll get back to you within
                    24 hours.
                  </p>

                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-8"
                    >
                      <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                        <Check className="h-8 w-8 text-green-600" />
                      </div>
                      <h4 className="font-serif text-xl font-medium">
                        Thank You!
                      </h4>
                      <p className="text-sm text-muted-foreground mt-2">
                        We&apos;ve received your inquiry and will be in touch
                        shortly.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <input
                        type="hidden"
                        name="packageName"
                        value={formData.packageName}
                      />

                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium mb-2"
                        >
                          Full Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className="w-full px-4 py-3 bg-secondary rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium mb-2"
                        >
                          Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full px-4 py-3 bg-secondary rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium mb-2"
                        >
                          Phone / WhatsApp
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="w-full px-4 py-3 bg-secondary rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block text-sm font-medium mb-2"
                        >
                          Message
                        </label>
                        <textarea
                          id="message"
                          rows={4}
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({ ...formData, message: e.target.value })
                          }
                          placeholder="Tell us about your travel dates, group size, and any special requests..."
                          className="w-full px-4 py-3 bg-secondary rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-4 bg-foreground text-background rounded-full font-medium hover:bg-foreground/90 transition-colors"
                      >
                        Send Inquiry
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
