"use client"

import { PageData } from "@/types"

interface Props {
  data?: PageData["fifth"]
}

const Check = () => (
  <div className="flex items-center justify-center w-9 h-9 rounded-full bg-green-500 text-white font-bold text-[13px]">
    ✓
  </div>
)

const Cross = () => (
  <div className="flex items-center justify-center w-9 h-9 rounded-full bg-red-500 text-white font-bold text-[13px]">
    ✕
  </div>
)

export default function FifthHeroSection({ data }: Props) {
  if (!data) return null

  /* =======================
     CARD VARIANT (Vyapar)
  ======================== */
  if (data.variant === "cards") {
    return (
      <section className="w-full bg-[#d7e6e6] py-16 px-4">
        <div className="w-[80%] mx-auto text-center">

          <h2 className="font-bold text-[23px] text-black">
            {data.title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-14">

            {/* LEFT CARD */}
            <div className="rounded-[28px] overflow-hidden bg-white shadow-md">
              <div className="bg-teal-600 text-white font-bold text-[21px] py-3">
                {data.leftCard?.title}
              </div>

              <div className="p-8 text-left space-y-6">
                <p className="font-bold text-[16px] text-black">
                  {data.leftCard?.description}
                </p>

                <ul className="space-y-4">
                  {data.leftCard?.points?.map((item, i) => (
                    <li key={i} className="flex gap-4 font-bold text-[16px] text-gray-900">
                      <span className="text-[22px]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="font-bold text-[16px] text-black">
                  {data.leftCard?.footer}
                </p>
              </div>
            </div>

            {/* RIGHT CARD */}
            <div className="rounded-[28px] overflow-hidden bg-white shadow-md">
              <div className="bg-red-600 text-white font-bold text-[21px] py-7">
                {data.rightCard?.title}
              </div>

              <div className="p-8 text-left space-y-6">
                <p className="font-bold text-[16px] text-black">
                  {data.rightCard?.description}
                </p>

                <ul className="space-y-4">
                  {data.rightCard?.points?.map((item, i) => (
                    <li key={i} className="flex gap-4 font-bold text-[16px] text-gray-900">
                      <span className="text-[22px]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="font-bold text-[16px] text-black">
                  {data.rightCard?.footer}
                </p>
              </div>
            </div>

          </div>

          {data.bottomTitle && (
            <>
              <h2 className="font-bold text-[21px] mt-14 text-black">
                {data.bottomTitle}
              </h2>

              <p className="mt-6 font-bold text-[16px] text-black">
                {data.bottomText1}
              </p>

              <p className="mt-4 font-bold text-[16px] text-black">
                {data.bottomText2}
              </p>
            </>
          )}

        </div>
      </section>
    )
  }

  /* =======================
     TABLE VARIANT
  ======================== */

  const hasTogether = data.features?.some(f => f.together !== undefined)

  return (
    <section
      className="w-full py-20 font-['Poppins']"
      style={{ backgroundColor: data.bg || "#d7e6e6" }}
    >
      <div className="w-[80%] mx-auto">

        <div className="text-center mb-14">
          <h2 className="font-bold text-[21px] text-gray-900">
            {data.title}
          </h2>

          {data.description && (
            <p className="mt-4 font-medium text-[16px] leading-relaxed text-gray-700">
              {data.description}
            </p>
          )}
          {data.secondTitle && (
            <h2 className="font-bold text-[16px] leading-relaxed text-black mt-4">
              {data.secondTitle}
            </h2>
          )}
        </div>

        <div className="hidden md:block rounded-2xl overflow-hidden shadow-lg border border-gray-200">

          <div className={`grid ${hasTogether ? "grid-cols-4" : "grid-cols-3"} bg-teal-200 text-black`}>
            <div className="p-5 text-center font-bold text-[16px]">Feature</div>
            <div className="p-5 text-center font-bold text-[16px]">FoodChow</div>
            <div className="p-5 text-center font-bold text-[16px]">
              {data.partnerLabel}
            </div>
            {hasTogether && (
              <div className="p-5 text-center font-bold text-[16px]">
                Together
              </div>
            )}
          </div>

          {data.features?.map((f, i) => (
            <div
              key={i}
              className={`grid ${hasTogether ? "grid-cols-4" : "grid-cols-3"} items-center ${i % 2 === 0 ? "bg-gray-50" : "bg-gray-100"
                }`}
            >
              <div className="p-5 font-bold text-[16px] text-gray-900 text-center">
                {f.name}
              </div>

              <div className="flex justify-center p-5">
                {f.foodchow ? <Check /> : <Cross />}
              </div>

              <div className="flex justify-center p-5">
                {f.partner ? <Check /> : <Cross />}
              </div>

              {hasTogether && (
                <div className="flex justify-center p-5">
                  {f.together ? <Check /> : <Cross />}
                </div>
              )}
            </div>
          ))}

        </div>
        <br />
        {data.subtitle && (
          <p className="mt-4 text-[21px] font-bold text-gray-600 text-center">
            {data.subtitle}
          </p>
        )}
      </div>
    </section>
  )
}