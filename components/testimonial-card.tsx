"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import type { Testimonial } from "@/lib/data"

interface TestimonialCardProps {
  testimonial: Testimonial
  index?: number
}

export function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-card rounded-2xl p-8 shadow-sm"
    >
      {/* Quote Icon */}
      <Quote className="h-8 w-8 text-accent/50 mb-4" />

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star
            key={i}
            className="h-4 w-4 fill-accent text-accent"
          />
        ))}
      </div>

      {/* Quote */}
      <blockquote className="text-foreground leading-relaxed">
        &quot;{testimonial.quote}&quot;
      </blockquote>

      {/* Author */}
      <div className="mt-6 pt-6 border-t border-border">
        <p className="font-serif font-medium text-foreground">
          {testimonial.name}
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          {testimonial.location}
        </p>
        <p className="text-xs text-accent mt-2">{testimonial.package}</p>
      </div>
    </motion.div>
  )
}
