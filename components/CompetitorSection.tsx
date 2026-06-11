"use client"

import Image from "next/image"
import { PageData } from "@/types"

interface Props {
  data?: PageData["forth"]
}

export default function ForthHeroSection({ data }: Props) {
  if (!data) return null

  /* =======================
     TWO CARDS VARIANT (POSist)
  ======================== */
  if (data.bestForTitle && data.bestForPoints) {
    return (
      <section className="w-full bg-[#d7e6e6] py-16 px-4">
        <div className="w-[80%] mx-auto text-center">

          <h2 className="font-['Poppins'] font-bold text-[21px] leading-relaxed text-black text-center">
            {data.title}
          </h2>

          <p className="mt-4 font-['Poppins'] font-bold text-[16px] leading-relaxed text-black text-center">
            {data.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-14">

            {/* LEFT CARD - red */}
            <div className="rounded-[28px] overflow-hidden bg-white shadow-md">
              <div className="bg-red-600 text-white font-['Poppins'] font-bold text-[21px] leading-relaxed text-center py-6">
                Without Unified Integration
              </div>
              <div className="p-6 sm:p-8 text-left space-y-6">
                <ul className="space-y-4">
                  {data.points.split("\n").map((item, i) => (
                    <li key={i} className="flex items-start gap-4 font-['Poppins'] font-bold text-[16px] leading-relaxed text-black">
                      <span className="min-w-[28px] flex items-start justify-center text-[22px] leading-none">•</span>
                      <span>{item.replace(/^•\s*/, "")}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* RIGHT CARD - teal */}
            <div className="rounded-[28px] overflow-hidden bg-white shadow-md">
              <div className="bg-teal-600 text-white font-['Poppins'] font-bold text-[21px] leading-relaxed text-center py-6">
                {data.bestForTitle}
              </div>
              <div className="p-6 sm:p-8 text-left space-y-6">
                <ul className="space-y-4">
                  {data.bestForPoints.split("\n").map((item, i) => (
                    <li key={i} className="flex items-start gap-4 font-['Poppins'] font-bold text-[16px] leading-relaxed text-black">
                      <span className="min-w-[28px] flex items-start justify-center text-[22px] leading-none">•</span>
                      <span>{item.replace(/^•\s*/, "")}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>

          {data.footer && (
            <>
              <br />
              <p className="font-['Poppins'] font-bold text-[16px] leading-relaxed text-black">
                {data.footer}
              </p>
            </>
          )}

        </div>
      </section>
    )
  }

  /* =======================
     DEFAULT TEXT + IMAGE VARIANT
  ======================== */
  return (
    <section className="w-full bg-white py-16 px-4">
      <div className="w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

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

      </div>
    </section>
  )
}