"use client"

import Image from "next/image"
import { PageData } from "@/types"

interface Props {
  data?: PageData["seventh"]
}

export default function SeventhHeroSection({ data }: Props) {
  if (!data) return null

  /* =======================
     FULL IMAGE VARIANT (GoFrugal)
  ======================== */
  if (data.variant === "full-image") {
    return (
      <section className="w-full bg-[#CFEBE9] py-24 font-['Poppins']">
        <div className="w-[80%] mx-auto text-center">

          <h2 className="font-bold text-[21px] text-black mb-12">
            {data.title}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
            {data.features.map((feature, index) => (
              <div key={index} className="bg-white shadow-sm rounded-lg overflow-hidden w-full max-w-[300px]">
                <div className="relative w-full h-64 bg-[#fff]">
                  <Image src={feature.icon} alt={feature.title} fill className="object-cover rounded-t-lg" priority={index === 0} />
                </div>
                <div className="bg-gray-100 p-6 text-center h-full flex flex-col">
                  <h3 className="font-bold text-[16px] text-black min-h-[64px] flex items-start justify-center text-center">
                    {feature.title}
                  </h3>

                  <p className="mt-3 font-medium text-[16px] text-gray-700">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    )
  }

  /* =======================
     TEXT + IMAGE VARIANT (POSist)
  ======================== */
  if (data.variant === "textImage") {
    return (
      <section
        className="w-full py-16 px-4 font-['Poppins']"
        style={{ backgroundColor: data.bg || "#ffffff" }}
      >
        <div className="w-[80%] mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">

          <div className="space-y-6 max-w-[600px] text-left">
            <h2 className="font-bold text-[21px] leading-relaxed text-gray-900">
              {data.title}
            </h2>

            {data.description && (
              <p className="font-bold text-[16px] leading-relaxed text-gray-800">
                {data.description}
              </p>
            )}

            <ul className="space-y-1">
              {data.features.map((f, i) => (
                <li key={i} className="font-semibold text-[16px] leading-relaxed text-gray-600">
                  {f.title}
                </li>
              ))}
            </ul>

            {data.footer && (
              <p className="font-bold text-[16px] leading-relaxed text-gray-800">
                {data.footer}
              </p>
            )}
          </div>

          {data.logo && (
            <div className="relative rounded-[26px] overflow-hidden border-2 border-teal-400 w-full lg:w-[1300px]">
              <div className="relative w-full h-[200px] sm:h-[280px] md:h-[380px] lg:h-[450px]">
                <Image src={data.logo} alt={data.title} fill priority className="object-cover" />
              </div>
            </div>
          )}

        </div>
      </section>
    )
  }

  /* =======================
     DEFAULT ICON VARIANT
  ======================== */
  return (
    <section className="w-full bg-white py-20 font-['Poppins']">
      <div className="w-[80%] mx-auto text-center">

        <h2 className="font-bold text-[21px] leading-[1.4] text-black">
          {data.title}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-20">
          {data.features.map((feature, index) => (
            <div key={index} className="relative bg-[#f3f6f6] rounded-[28px] pt-20 pb-10 px-3 border border-gray-100 shadow-sm text-center flex flex-col justify-start">
              <div className="absolute -top-[45px] left-1/2 -translate-x-1/2">
                <div className="w-[95px] h-[95px] flex items-center justify-center">
                  <Image src={feature.icon} alt={feature.title} width={65} height={65} className="object-contain" priority={index === 0} />
                </div>
              </div>
              <h3 className="mt-6 font-bold text-[16px] leading-[1.4] text-black min-h-[48px] flex items-start justify-center text-center">
                {feature.title}
              </h3>

              <p className="mt-4 font-semibold text-[16px] leading-[1.6] text-gray-600 flex-grow">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}