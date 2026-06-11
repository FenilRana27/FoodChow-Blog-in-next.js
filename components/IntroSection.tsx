"use client"

import Image from "next/image"
import { PageData } from "@/types"

interface Props {
  data?: PageData["third"]
}

export default function ThirdHeroSection({ data }: Props) {
  if (!data) return null

  return (
    <section className="w-full bg-white py-16 px-4">
      <div className="w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* LEFT TEXT */}
        <div className="space-y-6 text-center md:text-left">

          <h2 className="font-bold text-[21px] leading-relaxed text-gray-900">
            {data.title}
          </h2>

          <p className="font-bold text-[16px] leading-relaxed text-gray-900">
            {data.description}
          </p>

          <p className="font-bold text-[16px] leading-relaxed text-gray-600 whitespace-pre-line">
            {data.points}
          </p>

          {data.footer && (
            <p className="font-bold text-[16px] leading-relaxed text-gray-900">
              {data.footer}
            </p>
          )}

        </div>

        {/* RIGHT IMAGE */}
        {data.image && (
          <div className="relative rounded-[26px] overflow-hidden border-2 border-teal-400 w-full h-[380px]">
            <Image
              src={data.image}
              alt={data.imageAlt || ""}
              fill
              priority
              className="object-cover"
            />
          </div>
        )}

      </div>
    </section>
  )
}