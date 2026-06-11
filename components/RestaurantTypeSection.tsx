"use client";

import Image from "next/image";
import { PageData } from "@/types";

interface Props {
  data?: PageData["ninth"];
}

const Check = () => (
  <div className="flex items-center justify-center w-9 h-9 rounded-full bg-green-500 text-white font-bold text-[13px]">✓</div>
);
const Cross = () => (
  <div className="flex items-center justify-center w-9 h-9 rounded-full bg-red-500 text-white font-bold text-[13px]">✕</div>
);

export default function NinthHeroSection({ data }: Props) {
  if (!data) return null;

  /* ================= PETPOOJA ================= */
  if (data.type === "petpooja") {
  return (
    <section style={{ position: "relative", width: "100%", height: "500px", overflow: "hidden", backgroundColor: "#000" }}>
  <img src={data.images?.background} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover" }} />
  <img src={data.images?.overlay} style={{ position: "absolute", top: 0, left: 0, height: "100%" }} />
  <img src={data.images?.design} style={{ position: "absolute", top: "80px", left: "90px", width: "500px" }} />
  <img src={data.images?.growth} style={{ position: "absolute", top: "140px", left: "90px", width: "500px" }} />
  <img src={data.images?.liveDemo} style={{ position: "absolute", top: "210px", left: "90px", width: "500px" }} />
  <div style={{ position: "absolute", top: "40px", left: "90px", fontWeight: 700, fontSize: "17px", color: "#fff" }}>
    We Get You Customers ( FOR FREE)
  </div>
  <div style={{ position: "absolute", top: "260px", left: "90px", fontWeight: 700, fontSize: "17px", color: "#fff" }}>
    What Big Brands Use To Dominate Markets Is Now Available
    <br />For Local Restaurants.
  </div>
  <a href="#" style={{ position: "absolute", top: "350px", left: "90px", width: "500px", height: "60px", backgroundColor: "#E9E9E9", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 50px", fontWeight: 800, fontSize: "17px", color: "#000", boxShadow: "0px 8px 0px #000" }}>
    <span style={{ fontSize: "40px", fontWeight: 900 }}>{">>"}</span>
    REGISTER TO LEARN MORE
    <span style={{ fontSize: "40px", fontWeight: 900 }}>{">>"}</span>
  </a>
</section>
  );
}

  /* ================= VYAPAR ================= */
  if (data.type === "vyapar") {
    return (
      <section className="w-full bg-white py-20 font-['Poppins']">
        <div className="w-[80%] mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-bold text-[21px] text-black">FoodChow vs Vyapar – Side-by-Side Comparison</h2>
          </div>
          <div className="hidden md:block rounded-2xl overflow-hidden shadow-lg border border-gray-200">
            <div className="grid grid-cols-3 bg-teal-200 text-black">
              {["Feature", "FoodChow", "Vyapar"].map((title, index) => (
                <div key={index} className="p-5 text-center font-bold text-[20px]">{title}</div>
              ))}
            </div>
            {data.features?.map((f, i) => (
              <div key={i} className={`grid grid-cols-3 items-center ${i % 2 === 0 ? "bg-gray-50" : "bg-gray-100"}`}>
                <div className="p-5 font-bold text-[16px] text-black text-center">{f.name}</div>
                <div className="flex justify-center p-5">{f.foodchow ? <Check /> : <Cross />}</div>
                <div className="flex justify-center p-5">{f.vyapar ? <Check /> : <Cross />}</div>
              </div>
            ))}
          </div>
          <br /><br />
          <p className="text-center font-bold text-[21px] leading-relaxed text-gray-600">
            This shows FoodChow focuses on operations, while Vyapar focuses on accounting.
          </p>
        </div>
      </section>
    );
  }

  /* ================= EZO ================= */
  if (data.type === "ezo") {
    return (
      <section className="w-full bg-white py-24 font-['Poppins']">
        <div className="w-[80%] mx-auto text-center">
          <h2 className="font-[700] text-[21px] text-black">DETAILED ROLE COMPARISON</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center mt-12">
            {data.features?.map((feature: any, index: number) => (
              <div key={index} className="bg-white shadow-sm rounded-lg overflow-hidden w-full max-w-[300px]">
                <div className="relative w-full h-64">
                  {feature.image && <Image src={feature.image} alt={feature.title} fill className="object-cover" />}
                </div>
                <div className="bg-gray-100 p-6 text-center h-full flex flex-col">
                  <h3 className="font-[700] text-[16px] text-black min-h-[50px] flex items-start justify-center text-center">
                    {feature.title}
                  </h3>

                  <p className="mt-3 font-bold text-[16px] text-gray-700 flex-grow">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* ================= POSIST ================= */
  if (data.type === "posist") {
    return (
      <section className="w-full bg-[#d7e6e6] py-20 font-['Poppins']">
        <div className="w-[80%] mx-auto text-center">
          <div className="flex justify-center mb-8">
            <Image src="/Group 4994.png" alt="FoodChow Logo" width={150} height={50} priority />
          </div>
          <h2 className="font-bold text-[21px] text-black">FoodChow + POSist Features</h2>
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
            {data.features?.map((feature, index) => (
              <div key={index} className="bg-white w-full max-w-[320px] min-h-[250px] rounded-[20px] shadow-md p-6 flex flex-col text-left transition duration-300 hover:shadow-xl">
                <div className="w-[65px] h-[65px] flex items-center justify-center mb-4">
                  {feature.image && <Image src={feature.image} alt={feature.title || ""} width={55} height={55} className="object-contain" />}
                </div>
                <h3 className="font-bold text-[16px] text-black min-h-[56px] flex items-start justify-center text-center">
                  {feature.title}
                </h3>

                <p className="mt-3 font-semibold text-[16px] text-gray-700">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* ================= LIMETRAY ================= */
  if (data.type === "limetray") {
    return (
      <section className="w-full bg-[#fff] py-24 font-['Poppins']">
        <div className="w-[80%] mx-auto text-center">
          <div className="mb-12">
            <h2 className="font-bold text-[21px] text-black">Detailed Feature Comparison</h2>
            <br />
            <h3 className="font-bold text-[21px] text-gray-600">FoodChow Key Features</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
            {data.features?.map((feature, index) => (
              <div key={index} className="bg-white shadow-sm rounded-lg overflow-hidden w-full max-w-[300px]">
                <div className="relative w-full h-64 bg-[#fff]">
                  <Image src={feature.image || ""} alt={feature.title || ""} fill className="object-cover rounded-t-lg" />
                </div>
                <div className="bg-gray-100 p-6 text-center h-full">
                  <h3 className="font-bold text-[16px] text-black">{feature.title}</h3>
                  <p className="mt-3 font-medium text-[17x] text-gray-700">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return null;
}