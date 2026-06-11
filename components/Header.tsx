import Link from "next/link"
import { PageData } from "@/types"

interface Props {
  data: PageData["hero"]
  breadcrumbTitle?: string
}

export default function HeroSection({ data, breadcrumbTitle }: Props) {
  return (
    <section className="w-full bg-black text-white">
      <div className="w-[90%] lg:w-[80%] mx-auto py-16 text-center">
        <h1 className="font-['Poppins'] font-bold text-[32px] lg:text-[33px] leading-tight">
          {data.pageTitle}
        </h1>

        <p className="mt-6 font-['Poppins'] font-medium text-center break-words lg:whitespace-nowrap lg:text-[clamp(18px,1.6vw,25px)]">
          <Link href="/" className="hover:text-gray-300 transition">
            Home
          </Link>

          <span className="text-gray-400 px-2">›</span>

          <Link href="/comparison" className="hover:text-gray-300 transition">
            Comparison
          </Link>

          <span className="text-gray-400 px-2">›</span>

          <span>{breadcrumbTitle || data.breadcrumbLabel}</span>
        </p>
      </div>
    </section>
  )
}
