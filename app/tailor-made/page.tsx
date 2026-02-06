"use client"

import React from "react"

import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Check, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

const interests = [
  { id: "beach", label: "Beach & Coast" },
  { id: "culture", label: "Culture & Heritage" },
  { id: "wildlife", label: "Wildlife & Safari" },
  { id: "tea", label: "Tea Country" },
  { id: "wellness", label: "Wellness & Ayurveda" },
  { id: "adventure", label: "Adventure & Trekking" },
  { id: "food", label: "Food & Culinary" },
  { id: "photography", label: "Photography" },
]

const hotelClasses = [
  { value: "3-star", label: "3-Star Comfort" },
  { value: "4-star", label: "4-Star Superior" },
  { value: "5-star", label: "5-Star Luxury" },
  { value: "boutique", label: "Boutique & Unique" },
]

const budgetRanges = [
  { value: "budget", label: "$1,500 - $2,500" },
  { value: "mid", label: "$2,500 - $4,000" },
  { value: "luxury", label: "$4,000 - $6,000" },
  { value: "ultra", label: "$6,000+" },
]

interface FormData {
  name: string
  email: string
  whatsapp: string
  travelDates: string
  travelers: string
  budget: string
  hotelClass: string
  interests: string[]
  notes: string
}

export default function TailorMadePage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    whatsapp: "",
    travelDates: "",
    travelers: "2",
    budget: "",
    hotelClass: "",
    interests: [],
    notes: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const toggleInterest = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(id)
        ? prev.interests.filter((i) => i !== id)
        : [...prev.interests, id],
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, this would send to an API
    setIsSubmitted(true)
  }

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="absolute inset-0">
          <Image
            src="/images/experiences/tea.jpg"
            alt="Luxury Sri Lanka"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 container mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] uppercase text-white/80 mb-6">
              <Sparkles className="h-4 w-4" />
              Bespoke Travel
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-white max-w-3xl mx-auto leading-tight text-balance">
              Create Your Perfect Sri Lankan Journey
            </h1>
            <p className="mt-6 text-lg text-white/80 max-w-2xl mx-auto">
              Tell us your dreams, and we&apos;ll craft an extraordinary
              itinerary tailored exclusively to you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                  <Check className="h-10 w-10 text-green-600" />
                </div>
                <h2 className="font-serif text-3xl font-medium">Thank You!</h2>
                <p className="text-muted-foreground mt-4 max-w-md mx-auto">
                  We&apos;ve received your inquiry and our travel experts will
                  craft a personalized proposal for you within 48 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="mt-8 px-8 py-4 bg-foreground text-background rounded-full font-medium hover:bg-foreground/90 transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </motion.div>
            ) : (
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                onSubmit={handleSubmit}
                className="space-y-12"
              >
                {/* Personal Info */}
                <div>
                  <h2 className="font-serif text-2xl font-medium mb-6">
                    Your Details
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium mb-2"
                      >
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-secondary rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium mb-2"
                      >
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-secondary rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label
                        htmlFor="whatsapp"
                        className="block text-sm font-medium mb-2"
                      >
                        WhatsApp Number
                      </label>
                      <input
                        type="tel"
                        id="whatsapp"
                        value={formData.whatsapp}
                        onChange={(e) =>
                          setFormData({ ...formData, whatsapp: e.target.value })
                        }
                        placeholder="+1 234 567 8900"
                        className="w-full px-4 py-3 bg-secondary rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                  </div>
                </div>

                {/* Travel Details */}
                <div>
                  <h2 className="font-serif text-2xl font-medium mb-6">
                    Travel Details
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="travelDates"
                        className="block text-sm font-medium mb-2"
                      >
                        Preferred Travel Dates{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="travelDates"
                        required
                        value={formData.travelDates}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            travelDates: e.target.value,
                          })
                        }
                        placeholder="e.g., March 15-28, 2026 or Flexible"
                        className="w-full px-4 py-3 bg-secondary rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="travelers"
                        className="block text-sm font-medium mb-2"
                      >
                        Number of Travelers{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="travelers"
                        required
                        value={formData.travelers}
                        onChange={(e) =>
                          setFormData({ ...formData, travelers: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-secondary rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      >
                        <option value="1">1 Traveler</option>
                        <option value="2">2 Travelers</option>
                        <option value="3">3 Travelers</option>
                        <option value="4">4 Travelers</option>
                        <option value="5">5 Travelers</option>
                        <option value="6+">6+ Travelers</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Budget */}
                <div>
                  <h2 className="font-serif text-2xl font-medium mb-2">
                    Budget Range
                  </h2>
                  <p className="text-sm text-muted-foreground mb-6">
                    Per person, excluding international flights
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {budgetRanges.map((range) => (
                      <button
                        key={range.value}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, budget: range.value })
                        }
                        className={cn(
                          "p-4 rounded-xl border-2 transition-all text-sm font-medium",
                          formData.budget === range.value
                            ? "border-foreground bg-foreground text-background"
                            : "border-border hover:border-foreground/50"
                        )}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Hotel Class */}
                <div>
                  <h2 className="font-serif text-2xl font-medium mb-6">
                    Accommodation Preference
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {hotelClasses.map((hotel) => (
                      <button
                        key={hotel.value}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, hotelClass: hotel.value })
                        }
                        className={cn(
                          "p-4 rounded-xl border-2 transition-all text-sm font-medium",
                          formData.hotelClass === hotel.value
                            ? "border-foreground bg-foreground text-background"
                            : "border-border hover:border-foreground/50"
                        )}
                      >
                        {hotel.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Interests */}
                <div>
                  <h2 className="font-serif text-2xl font-medium mb-2">
                    What Interests You?
                  </h2>
                  <p className="text-sm text-muted-foreground mb-6">
                    Select all that apply
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {interests.map((interest) => (
                      <button
                        key={interest.id}
                        type="button"
                        onClick={() => toggleInterest(interest.id)}
                        className={cn(
                          "p-4 rounded-xl border-2 transition-all text-sm font-medium flex items-center justify-center gap-2",
                          formData.interests.includes(interest.id)
                            ? "border-foreground bg-foreground text-background"
                            : "border-border hover:border-foreground/50"
                        )}
                      >
                        {formData.interests.includes(interest.id) && (
                          <Check className="h-4 w-4" />
                        )}
                        {interest.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <h2 className="font-serif text-2xl font-medium mb-2">
                    Additional Notes
                  </h2>
                  <p className="text-sm text-muted-foreground mb-6">
                    Tell us anything else that will help us create your perfect
                    trip
                  </p>
                  <textarea
                    id="notes"
                    rows={6}
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData({ ...formData, notes: e.target.value })
                    }
                    placeholder="Special occasions, dietary requirements, mobility considerations, specific experiences you're dreaming of..."
                    className="w-full px-4 py-3 bg-secondary rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                  />
                </div>

                {/* Submit */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full md:w-auto px-12 py-4 bg-foreground text-background rounded-full font-medium hover:bg-foreground/90 transition-colors"
                  >
                    Send My Inquiry
                  </button>
                  <p className="text-xs text-muted-foreground mt-4">
                    By submitting this form, you agree to our privacy policy.
                    We&apos;ll respond within 48 hours.
                  </p>
                </div>
              </motion.form>
            )}
          </div>
        </div>
      </section>

      {/* Why Tailor-Made */}
      <section className="py-16 lg:py-24 bg-secondary">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-medium">
              Why Choose Tailor-Made?
            </h2>
            <p className="mt-4 text-muted-foreground">
              Every journey we create is as unique as the traveler embarking on
              it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Completely Flexible",
                description:
                  "Your itinerary, your pace. Travel when you want, stay where you want, and do what you want.",
              },
              {
                title: "Expert Knowledge",
                description:
                  "Our team has decades of combined experience in Sri Lanka. We know the hidden gems.",
              },
              {
                title: "Personal Touch",
                description:
                  "From the moment you inquire to the day you return home, you'll have dedicated support.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <h3 className="font-serif text-xl font-medium mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
