"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { MapPin, Clock, ArrowRight } from "lucide-react"
import type { Package } from "@/lib/data"

interface PackageCardProps {
  pkg: Package
  index?: number
}

export function PackageCard({ pkg, index = 0 }: PackageCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/packages/${pkg.slug}`} className="group block">
        <article className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={pkg.images[0] || "/images/placeholder.jpg"}
              alt={pkg.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Duration Badge */}
            <div className="absolute top-4 right-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full">
              <span className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                <Clock className="h-3 w-3" />
                {pkg.days} Days
              </span>
            </div>

            {/* Price */}
            <div className="absolute bottom-4 left-4">
              <p className="text-white/80 text-xs">From</p>
              <p className="text-white font-serif text-2xl font-medium">
                ${pkg.priceFrom.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <h3 className="font-serif text-xl font-medium text-foreground group-hover:text-muted-foreground transition-colors">
              {pkg.title}
            </h3>

            {/* Locations */}
            <div className="mt-3 flex items-start gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
              <p className="text-sm text-muted-foreground line-clamp-1">
                {pkg.locations.join(" • ")}
              </p>
            </div>

            {/* Highlights */}
            <ul className="mt-4 space-y-1.5">
              {pkg.highlights.slice(0, 2).map((highlight, i) => (
                <li
                  key={i}
                  className="text-sm text-muted-foreground flex items-start gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-accent mt-2 shrink-0" />
                  <span className="line-clamp-1">{highlight}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="mt-6 flex items-center gap-2 text-sm font-medium text-foreground group-hover:gap-3 transition-all">
              <span>View Details</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </article>
      </Link>
    </motion.div>
  )
}
