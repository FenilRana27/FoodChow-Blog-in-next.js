"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { PageData } from "@/types"

interface Props {
  data?: PageData["fourteen"]
}

export default function FourteenHeroSection({ data }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  if (!data) return null

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="w-full bg-white py-28 font-['Poppins']">
      <div className="w-[80%] mx-auto">

        <div className="text-center mb-8">
          <h2 className="font-['Unbounded'] font-extrabold text-[21px] leading-[42px] text-black">
            FAQs
          </h2>
        </div>

        <div className="w-full flex justify-center mb-10">
          <div className="h-[4px] w-full max-w-[720px] bg-teal-400 rounded-full" />
        </div>

        <div className="space-y-6">

          {data.faqs.map((faq, index) => (
            <div key={index} className="bg-gray-200 rounded-xl overflow-hidden">

              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between px-6 md:px-8 py-5 md:py-6 text-left font-bold text-black"
              >
                <span className="pr-4 text-[16px]">{faq.question}</span>

                <ChevronDown
                  className={`min-w-[24px] transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  openIndex === index
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 md:px-8 pb-6 font-bold text-[16px] text-gray-700">
                    {faq.answer}
                  </div>
                </div>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}