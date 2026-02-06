"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import { Search, SlidersHorizontal, X } from "lucide-react"
import { packages } from "@/lib/data"
import { SectionHeading } from "@/components/section-heading"
import { PackageCard } from "@/components/package-card"
import { cn } from "@/lib/utils"

const durations = [
  { label: "All", value: "all" },
  { label: "5-7 Days", value: "5-7" },
  { label: "8-10 Days", value: "8-10" },
  { label: "11+ Days", value: "11+" },
]

const styles = [
  { label: "All", value: "all" },
  { label: "Cultural", value: "cultural" },
  { label: "Wildlife", value: "wildlife" },
  { label: "Beach", value: "beach" },
  { label: "Wellness", value: "wellness" },
  { label: "Adventure", value: "adventure" },
]

const budgets = [
  { label: "All", value: "all" },
  { label: "Under $2,000", value: "under-2000" },
  { label: "$2,000 - $2,500", value: "2000-2500" },
  { label: "Over $2,500", value: "over-2500" },
]

export default function PackagesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDuration, setSelectedDuration] = useState("all")
  const [selectedStyle, setSelectedStyle] = useState("all")
  const [selectedBudget, setSelectedBudget] = useState("all")
  const [showFilters, setShowFilters] = useState(false)

  const filteredPackages = useMemo(() => {
    return packages.filter((pkg) => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesSearch =
          pkg.title.toLowerCase().includes(query) ||
          pkg.locations.some((loc) => loc.toLowerCase().includes(query)) ||
          pkg.highlights.some((h) => h.toLowerCase().includes(query))
        if (!matchesSearch) return false
      }

      // Duration filter
      if (selectedDuration !== "all") {
        if (selectedDuration === "5-7" && (pkg.days < 5 || pkg.days > 7))
          return false
        if (selectedDuration === "8-10" && (pkg.days < 8 || pkg.days > 10))
          return false
        if (selectedDuration === "11+" && pkg.days < 11) return false
      }

      // Style filter
      if (selectedStyle !== "all" && pkg.style !== selectedStyle) return false

      // Budget filter
      if (selectedBudget !== "all") {
        if (selectedBudget === "under-2000" && pkg.priceFrom >= 2000)
          return false
        if (
          selectedBudget === "2000-2500" &&
          (pkg.priceFrom < 2000 || pkg.priceFrom > 2500)
        )
          return false
        if (selectedBudget === "over-2500" && pkg.priceFrom <= 2500) return false
      }

      return true
    })
  }, [searchQuery, selectedDuration, selectedStyle, selectedBudget])

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedDuration("all")
    setSelectedStyle("all")
    setSelectedBudget("all")
  }

  const hasActiveFilters =
    searchQuery ||
    selectedDuration !== "all" ||
    selectedStyle !== "all" ||
    selectedBudget !== "all"

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-secondary">
        <div className="container mx-auto px-6 lg:px-12">
          <SectionHeading
            label="Tour Packages"
            title="Discover Our Curated Journeys"
            description="Thoughtfully crafted itineraries that reveal the very best of Sri Lanka. Each journey is designed to create unforgettable memories."
          />
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-b border-border sticky top-20 lg:top-24 bg-background/95 backdrop-blur-md z-30">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search packages..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-secondary rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            {/* Filter Toggle (Mobile) */}
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center justify-center gap-2 px-4 py-3 bg-secondary rounded-full text-sm"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Filters</span>
            </button>

            {/* Desktop Filters */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Duration */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Duration:</span>
                <div className="flex gap-1">
                  {durations.map((d) => (
                    <button
                      key={d.value}
                      type="button"
                      onClick={() => setSelectedDuration(d.value)}
                      className={cn(
                        "px-3 py-1.5 text-xs rounded-full transition-colors",
                        selectedDuration === d.value
                          ? "bg-foreground text-background"
                          : "bg-secondary hover:bg-secondary/80"
                      )}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Style */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Style:</span>
                <div className="flex gap-1">
                  {styles.slice(0, 4).map((s) => (
                    <button
                      key={s.value}
                      type="button"
                      onClick={() => setSelectedStyle(s.value)}
                      className={cn(
                        "px-3 py-1.5 text-xs rounded-full transition-colors capitalize",
                        selectedStyle === s.value
                          ? "bg-foreground text-background"
                          : "bg-secondary hover:bg-secondary/80"
                      )}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear */}
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="flex items-center gap-1 px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="h-3 w-3" />
                  <span>Clear</span>
                </button>
              )}
            </div>
          </div>

          {/* Mobile Filters Panel */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-4 pt-4 border-t border-border"
            >
              <div className="space-y-4">
                {/* Duration */}
                <div>
                  <span className="text-xs text-muted-foreground block mb-2">
                    Duration
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {durations.map((d) => (
                      <button
                        key={d.value}
                        type="button"
                        onClick={() => setSelectedDuration(d.value)}
                        className={cn(
                          "px-3 py-1.5 text-xs rounded-full transition-colors",
                          selectedDuration === d.value
                            ? "bg-foreground text-background"
                            : "bg-secondary"
                        )}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Style */}
                <div>
                  <span className="text-xs text-muted-foreground block mb-2">
                    Style
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {styles.map((s) => (
                      <button
                        key={s.value}
                        type="button"
                        onClick={() => setSelectedStyle(s.value)}
                        className={cn(
                          "px-3 py-1.5 text-xs rounded-full transition-colors capitalize",
                          selectedStyle === s.value
                            ? "bg-foreground text-background"
                            : "bg-secondary"
                        )}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Budget */}
                <div>
                  <span className="text-xs text-muted-foreground block mb-2">
                    Budget
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {budgets.map((b) => (
                      <button
                        key={b.value}
                        type="button"
                        onClick={() => setSelectedBudget(b.value)}
                        className={cn(
                          "px-3 py-1.5 text-xs rounded-full transition-colors",
                          selectedBudget === b.value
                            ? "bg-foreground text-background"
                            : "bg-secondary"
                        )}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                </div>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="flex items-center gap-1 text-xs text-muted-foreground"
                  >
                    <X className="h-3 w-3" />
                    <span>Clear all filters</span>
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12">
          {filteredPackages.length > 0 ? (
            <>
              <p className="text-sm text-muted-foreground mb-8">
                Showing {filteredPackages.length} package
                {filteredPackages.length !== 1 ? "s" : ""}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPackages.map((pkg, index) => (
                  <PackageCard key={pkg.slug} pkg={pkg} index={index} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground">
                No packages match your criteria.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 text-sm font-medium text-foreground underline underline-offset-4"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
