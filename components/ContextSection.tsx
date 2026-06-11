"use client";

import Image from "next/image";
import { PageData } from "@/types";

interface Props {
  data?: PageData["eighth"];
}

const Check = () => (
  <div className="flex items-center justify-center w-9 h-9 rounded-full bg-green-500 text-white font-bold text-[13px]">✓</div>
);
const Cross = () => (
  <div className="flex items-center justify-center w-9 h-9 rounded-full bg-red-500 text-white font-bold text-[13px]">✕</div>
);

export default function EighthHeroSection({ data }: Props) {
  if (!data) return null;

  /* ================= TWO CARDS VARIANT (GoFrugal) ================= */
  if (data.type === "twoCards") {
    return (
      <section className="w-full py-16 px-4 font-['Poppins']" style={{ backgroundColor: data.bg || "#ffffff" }}>
        <div className="w-[80%] mx-auto text-center">
          <h2 className="font-bold text-[21px] leading-relaxed text-black">{data.title}</h2>
          {data.subtitle && <p className="mt-4 font-semibold text-[16px] leading-relaxed text-gray-700 whitespace-pre-line">{data.subtitle}</p>}
          {data.secondTitle && <p className="mt-4 font-semibold text-[16px] leading-relaxed text-black whitespace-pre-line">{data.secondTitle}</p>}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-14">
            {data.features?.map((feature, index) => (
              <div key={index} className="rounded-[28px] overflow-hidden bg-white shadow-md">
                <div className="bg-teal-600 text-white font-bold text-[21px] leading-relaxed text-center py-6">{feature.title}</div>
                <div className="p-6 sm:p-8 text-left space-y-4">
                  <ul className="space-y-4">
                    {feature.image.split("|").map((point, i) => (
                      <li key={i} className="flex items-start gap-4 font-bold text-[16px] leading-relaxed text-black">
                        <span className="min-w-[28px] flex items-start justify-center text-[22px] leading-none">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="font-bold text-[16px] leading-relaxed text-black">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* ================= COMPARISON TABLE VARIANT (Limetray) ================= */
  if (data.type === "comparison") {
    return (
      <section className="w-full bg-[#d7e6e6] py-20 font-['Poppins']">
        <div className="w-[80%] mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-bold text-[21px] leading-relaxed text-black">{data.title}</h2>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block rounded-2xl overflow-hidden shadow-lg border border-gray-200">
            <div className="grid grid-cols-3 bg-teal-200 text-black">
              {["Feature", "FoodChow", data.partnerLabel || "Partner"].map((title, index) => (
                <div key={index} className="p-5 text-center font-bold text-[16px]">{title}</div>
              ))}
            </div>
            {data.features?.map((f, i) => (
              <div key={i} className={`grid grid-cols-3 items-center ${i % 2 === 0 ? "bg-gray-50" : "bg-gray-100"}`}>
                <div className="p-5 font-bold text-[16px] text-black text-center">{f.title}</div>
                <div className="flex justify-center p-5">{f.foodchow ? <Check /> : <Cross />}</div>
                <div className="flex justify-center p-5">{f.partner ? <Check /> : <Cross />}</div>
              </div>
            ))}
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-8">
            {data.features?.map((f, i) => (
              <div key={i} className="rounded-2xl shadow-md border border-gray-200 p-6 bg-gray-50 space-y-4">
                <h3 className="font-semibold text-[18px] text-black text-center">{f.title}</h3>
                <div className="flex justify-between items-center text-[18px]">
                  <span>FoodChow</span>
                  {f.foodchow ? <Check /> : <Cross />}
                </div>
                <div className="flex justify-between items-center text-[18px]">
                  <span>{data.partnerLabel || "Partner"}</span>
                  {f.partner ? <Check /> : <Cross />}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    );
  }

  /* ================= CARDS VARIANT ================= */
  if (data.type === "cards") {
    return (
      <section className="w-full py-20 font-['Poppins']" style={{ backgroundColor: data.bg || "#ffffff" }}>
        <div className="w-[80%] mx-auto text-center">
          {data.logo && (
            <div className="flex justify-center mb-8">
              <Image src={data.logo} alt="logo" width={250} height={80} priority />
            </div>
          )}
          <h2 className="text-[23px] font-bold text-black">{data.title}</h2>
          {data.subtitle && <p className="mt-4 font-semibold text-[16px] text-black">{data.subtitle}</p>}
          {data.secondTitle && <h2 className="mt-4 font-semibold text-[16px] text-black">{data.secondTitle}</h2>}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 justify-items-center">
            {data.features?.map((feature, index) => {
              const card = (
                <div className="bg-white rounded-[17px] shadow-md overflow-hidden flex flex-col w-full max-w-[300px]">
                  {feature.image && (
                    <div className="relative w-full h-[150px]">
                      <Image src={feature.image} alt={feature.title} fill className="object-cover" />
                    </div>
                  )}
                  <div className="px-6 py-6 text-center flex flex-col flex-1">
                    <h3 className="font-bold text-black text-[16px] min-h-[60px] flex items-start justify-center text-center">
                      {feature.title}
                    </h3>

                    <p className="mt-3 font-semibold text-gray-600 text-[16px] flex-grow">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
              if (index === 4) return <div key={index} className="lg:col-start-2 flex justify-end">{card}</div>;
              if (index === 5) return <div key={index} className="lg:col-start-3 flex justify-start">{card}</div>;
              return <div key={index}>{card}</div>;
            })}
          </div>
          {data.footer && (<><br /><br /><h2 className="font-bold text-[18px] leading-relaxed text-black">{data.footer}</h2></>)}
        </div>
      </section>
    );
  }

  /* ================= TEXT + IMAGE LAYOUT ================= */
  if (data.type === "textImage") {
    return (
      <section className="w-full py-20 font-['Poppins']" style={{ backgroundColor: data.bg || "#ffffff" }}>
        <div className="w-[80%] mx-auto flex items-center justify-between gap-12">
          <div className="space-y-6 max-w-[600px] text-left">
            <h2 className="font-bold text-[21px] leading-relaxed text-gray-900">{data.title}</h2>
            {data.description && <p className="font-bold text-[16px] leading-relaxed text-gray-800">{data.description}</p>}
            {data.points && <p className="font-bold text-[16px] leading-relaxed text-gray-800" dangerouslySetInnerHTML={{ __html: data.points }} />}
            {data.extra?.map((text, i) => (
              <p key={i} className="font-bold text-[16px] leading-relaxed text-gray-800">{text}</p>
            ))}
          </div>
          {data.image && (
            <div className="relative rounded-[26px] overflow-hidden border-2 border-teal-400 w-[800px] h-[400px]">
              <Image src={data.image} alt="Restaurant" fill priority className="object-cover" />
            </div>
          )}
        </div>
      </section>
    );
  }

  return null;
}