import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { packages } from "@/lib/data"
import { PackageDetailClient } from "./package-detail-client"

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const pkg = packages.find((p) => p.slug === slug)

  if (!pkg) {
    return {
      title: "Package Not Found",
    }
  }

  return {
    title: pkg.title,
    description: pkg.shortDescription,
    openGraph: {
      title: `${pkg.title} | Ceylon Gate Travels`,
      description: pkg.shortDescription,
      images: [pkg.images[0] || "/images/hero.jpg"],
    },
  }
}

export function generateStaticParams() {
  return packages.map((pkg) => ({
    slug: pkg.slug,
  }))
}

export default async function PackageDetailPage({ params }: PageProps) {
  const { slug } = await params
  const pkg = packages.find((p) => p.slug === slug)

  if (!pkg) {
    notFound()
  }

  return <PackageDetailClient pkg={pkg} />
}
