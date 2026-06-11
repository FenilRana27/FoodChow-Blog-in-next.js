"use client"

import { PageData } from "@/types"

interface Props {
  data?: PageData["fifteen"]
}

export default function FifteenHeroSection({ data }: Props) {
  if (!data) return null

  return (
    <section
      className="w-full py-20 font-['Poppins']"
      style={{ backgroundColor: data.bg || "#ffffff" }}
    >
      <div className="w-[80%] mx-auto text-center">

        <h2 className="font-bold text-[21px] leading-[1.4] text-black">
          {data.title}
        </h2>

        {data.intro && (
          <p className="mt-4 font-bold text-[16px] leading-[1.5] text-gray-700">
            {data.intro}
          </p>
        )}

        <br />

        {data.text && (
          <p className="mt-4 font-bold text-gray-700 text-[16px] text-black">
            {data.text}
          </p>
        )}

        {data.points && (
          <p className="font-bold text-[16px] leading-relaxed text-gray-600 max-w-full mx-auto">
            {data.points.map((point, i) => (
              <span key={i}>
                • {point}
                <br />
              </span>
            ))}
          </p>
        )}

        {data.highlight && (
          <p className="mt-4 font-bold text-gray-700 text-[16px] text-black">
            {data.highlight}
          </p>
        )}

        {data.footer && (
          <p className="mt-4 font-bold text-[16px] leading-[1.5] text-gray-700">
            {data.footer}
          </p>
        )}

        <div className="mt-20 flex flex-col sm:flex-row justify-center gap-6">
          <a href={data.buttonLink} target="_blank" rel="noopener noreferrer">
            <button className="bg-teal-600 hover:bg-teal-700 transition-all duration-300 text-white font-bold text-[16px] px-8 sm:px-12 md:px-16 lg:px-20 py-3 rounded-full shadow-lg w-full sm:w-auto">
              {data.buttonText}
            </button>
          </a>
        </div>

      </div>
    </section>
  )
}