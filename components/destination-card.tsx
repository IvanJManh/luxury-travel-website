"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import type { Destination } from "@/lib/data"

interface DestinationCardProps {
  destination: Destination
  index?: number
  size?: "default" | "large"
}

export function DestinationCard({
  destination,
  index = 0,
  size = "default",
}: DestinationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        href={`/destinations/${destination.slug}`}
        className="group relative block overflow-hidden rounded-2xl"
      >
        <div
          className={`relative ${size === "large" ? "aspect-[3/4]" : "aspect-[4/5]"}`}
        >
          <Image
            src={destination.images[0] || "/images/placeholder.jpg"}
            alt={destination.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          {/* Content */}
          <div className="absolute inset-0 p-6 flex flex-col justify-end">
            <div className="flex items-end justify-between">
              <div>
                <h3 className="font-serif text-2xl md:text-3xl font-medium text-white">
                  {destination.name}
                </h3>
                <p className="mt-2 text-sm text-white/80 line-clamp-2 max-w-xs">
                  {destination.shortDescription}
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <ArrowUpRight className="h-5 w-5 text-white" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
