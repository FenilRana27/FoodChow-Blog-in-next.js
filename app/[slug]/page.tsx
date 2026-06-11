import { notFound } from "next/navigation"
import type { Metadata } from "next"

import { allPages } from "@/data/pages/index"

import Header from "@/components/Header"
import ProductCompare from "@/components/ProductCompare"
import IntroSection from "@/components/IntroSection"
import CompetitorSection from "@/components/CompetitorSection"
import FeatureTableSection from "@/components/FeatureTableSection"
import BenefitsSection from "@/components/BenefitsSection"
import CompetitorStrength from "@/components/CompetitorStrength"
import ContextSection from "@/components/ContextSection"
import RestaurantTypeSection from "@/components/RestaurantTypeSection"
import CardGridSection from "@/components/CardGridSection"
import ProsCons from "@/components/ProsCons"
import ProsConsSecond from "@/components/ProsConsSecond"
import MultiVariantSection from "@/components/MultiVariantSection"
import FAQ from "@/components/FAQ"
import DemoBookingSection from "@/components/DemoBookingSection"
import Footer from "@/components/Footer"
import WhichIsRightSection from "@/components/WhichIsRightSection"


interface Props {
  params: Promise<{ slug: string }>
}

const pageImports: Record<string, () => Promise<any>> = {
  petpooja: () => import("@/data/pages/PetPooja"),
  vyapar: () => import("@/data/pages/Vyapar"),
  ezo: () => import("@/data/pages/Ezo"),
  gofrugal: () => import("@/data/pages/GoFrugal"),
  posist: () => import("@/data/pages/POSist"),
  limetray:  () => import("@/data/pages/Limetray"),
}

async function getPageData(slug: string) {
  const importer = pageImports[slug]

  if (!importer) return null

  try {
    const module = await importer()
    return module.data
  } catch {
    return null
  }
}

export async function generateStaticParams() {
  return allPages.map((page) => ({
    slug: page.slug,
  }))
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {

  const { slug } = await params
  const data = await getPageData(slug.toLowerCase())

  if (!data) return { title: "Page Not Found" }

  return {
    title: data.seo.metaTitle,
    description: data.seo.metaDescription,
    keywords: data.seo.keywords,
  }
}


export default async function DynamicPage({ params }: Props) {
  const { slug } = await params
  const pageSlug = slug.toLowerCase()

  const data = await getPageData(pageSlug)

  if (!data) return notFound()

  return (
    <main>
      <Header data={data.hero} />
      <ProductCompare data={data.second} />
      <IntroSection data={data.third}/>
      <CompetitorSection data={data.forth} />
      <FeatureTableSection data={data.fifth} />
      <BenefitsSection data={data.sixth}/>
      <CompetitorStrength data={data.seventh}/>
      <ContextSection data={data.eighth} />
      <RestaurantTypeSection data={data.ninth}/>
      <CardGridSection data={data.tenth} />
      <ProsCons data={data.eleventh} />
      <WhichIsRightSection data={data.sixteen} />
      <ProsConsSecond data={data.twelve} />
      <MultiVariantSection data={data.thirteen} />
      <FAQ data={data.fourteen} />
      <DemoBookingSection data={data.fifteen} />
      <Footer />
    </main>
  )
}
