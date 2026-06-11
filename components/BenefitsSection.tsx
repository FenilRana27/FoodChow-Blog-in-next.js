"use client"

import Image from "next/image"
import { PageData } from "@/types"

interface Props {
  data?: PageData["sixth"]
}

export default function SixthHeroSection({ data }: Props) {
  if (!data) return null

  /* =======================
     FULL IMAGE VARIANT (GoFrugal)
  ======================== */
  if (data.variant === "full-image") {
    return (
      <section className="w-full bg-[#fff] py-24 font-['Poppins']">
        <div className="w-[80%] mx-auto text-center">

          <h2 className="font-bold text-[27px] text-black mb-12">
            {data.title}
          </h2>

          {data.subtitle && (
            <p className="mt-4 font-bold text-[16px] text-gray-600 mb-12">
              {data.subtitle}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
            {data.features.map((feature, index) => (
              <div
                key={index}
                className="bg-white shadow-sm rounded-lg overflow-hidden w-full max-w-[300px]"
              >
                <div className="relative w-full h-64 bg-[#fff]">
                  <Image
                    src={feature.icon}
                    alt={feature.title}
                    fill
                    className="object-cover rounded-t-lg"
                    priority={index === 0}
                  />
                </div>

                <div className="bg-gray-100 p-6 text-center h-full flex flex-col">
                  <h3 className="font-bold text-[16px] text-black min-h-[52px]">
                    {feature.title}
                  </h3>

                  <p className="mt-3 font-medium text-[16px] text-gray-700">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {data.buttonText && (
            <div className="mt-20">
              <button className="bg-teal-600 hover:bg-teal-700 transition duration-300 text-white font-bold text-[16px] px-10 py-4 rounded-full shadow-lg w-full sm:w-auto">
                {data.buttonText}
              </button>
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
    <section
      className="w-full py-20 font-['Poppins']"
      style={{ backgroundColor: data.bg || "#d7e6e6" }}
    >
      <div className="w-[80%] mx-auto text-center">

        <h2 className="font-bold text-[21px] leading-[1.4] text-black">
          {data.title}
        </h2>

        {data.subtitle && (
          <p className="mt-4 font-bold text-[16px] leading-[1.5] text-gray-600">
            {data.subtitle}
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-20">
          {data.features.map((feature, index) => (
            <div
              key={index}
              className="relative bg-[#f3f6f6] rounded-[28px] pt-20 pb-10 px-1 border border-gray-100 shadow-sm text-center flex flex-col justify-start"
            >
              <div className="absolute -top-[45px] left-1/2 -translate-x-1/2">
                <div className="w-[95px] h-[95px] flex items-center justify-center">
                  <Image
                    src={feature.icon}
                    alt={feature.title}
                    width={65}
                    height={65}
                    className="object-contain"
                    priority={index === 0}
                  />
                </div>
              </div>

              <div className="flex flex-col text-center h-full">
                <h3 className="mt-6 font-bold text-[16px] leading-[1.4] text-black h-[56px] flex items-start justify-center text-center">
                  {feature.title}
                </h3>

                <p className="mt-4 font-semibold text-[16px] leading-[1.6] text-gray-600 flex-grow">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {data.buttonText && (
          <div className="mt-20">
            <button className="bg-teal-600 hover:bg-teal-700 transition duration-300 text-white font-bold text-[16px] px-8 sm:px-12 md:px-16 lg:px-20 py-4 rounded-full shadow-lg w-full sm:w-auto">
              {data.buttonText}
            </button>
          </div>
        )}

      </div>
    </section>
  )
}