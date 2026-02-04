"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import CTA from "@/components/CTA";

export default function Home() {
  const [shipments, setShipments] = useState(0);
  const [locations, setLocations] = useState(0);

  // Synchronized Counter Logic
  useEffect(() => {
    const shipmentTarget = 3500;
    const locationTarget = 20;
    const duration = 2000; // Total duration in ms (2 seconds)
    const frameRate = 1000 / 60; // 60fps
    const totalFrames = Math.round(duration / frameRate);
    
    let frame = 0;
    const interval = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      
      setShipments(Math.floor(shipmentTarget * progress));
      setLocations(Math.floor(locationTarget * progress));

      if (frame === totalFrames) {
        setShipments(shipmentTarget);
        setLocations(locationTarget);
        clearInterval(interval);
      }
    }, frameRate);

    return () => clearInterval(interval);
  }, []);

  return (
    /* Fix 1: overflow-x-hidden on main prevents horizontal scroll from animations */
    <main className="font-sans overflow-x-hidden w-full relative">

      {/* Hero Section */}
      <section className="relative w-full h-[700px] md:h-screen overflow-hidden">
        <Image
          src="/images/hero.png"
          alt="Port Shipping"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <motion.h1
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-white leading-tight drop-shadow-lg max-w-5xl"
          >
            Intelligent Tracking Limited — Your Gateway to Compliant Shipping
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-lg md:text-2xl text-gray-200 drop-shadow max-w-3xl mx-auto"
          >
            Official CTN & ACD providers. Trusted maritime logistics experts for West African and global trade.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-10 flex flex-col sm:flex-row justify-center gap-6"
          >
            <a
              href="/ctn"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg shadow-lg transform transition hover:scale-105"
            >
              Apply for CTN Now
            </a>
            <a
              href="/services"
              className="px-8 py-4 border border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-700 transition transform hover:scale-105"
            >
              Explore Our Services
            </a>
          </motion.div>
        </div>
      </section>

      {/* Urgency Banner - Fix 2: Wrapped in overflow-hidden to prevent scale-out scroll */}
      <div className="overflow-hidden">
        <motion.section
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="bg-red-600 text-white py-4 text-center font-bold text-sm md:text-xl px-4"
        >
          Avoid Penalties: Liberia CTN must be validated at least 5 days before vessel arrival.
        </motion.section>
      </div>

      {/* Key Stats */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {[
            { label: "Shipments Validated", value: `${shipments}+` },
            { label: "Safety & Compliance", value: "100%" },
            { label: "Support Helpline", value: "24/7" },
            { label: "Strategic Locations", value: `${locations}+` },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="bg-white shadow-md rounded-xl p-8 border border-gray-100"
            >
              <h3 className="text-4xl font-bold text-blue-700">{stat.value}</h3>
              <p className="text-gray-600 mt-2 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 text-center">
            Our Core Services
          </h2>
          <div className="mt-12 grid md:grid-cols-3 gap-10">
            {/* Service Cards */}
            <ServiceCard 
                img="/images/ctn.jpg" 
                title="Cargo Tracking Note (CTN)" 
                desc="Official CTN issuance and validation for African ports. Fast, secure, and compliant." 
            />
            <ServiceCard 
                img="/images/logistics.jpg" 
                title="Logistics & Consultancy" 
                desc="Port management, documentation, and LDC freight optimization for cost efficiency." 
            />
            <ServiceCard 
                img="/images/gtms.jpg" 
                title="GTMS Ecosystem" 
                desc="Proprietary technology connecting CTN issuance directly to port authorities." 
            />
          </div>
        </div>
      </section>

      {/* LDC Table */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-900 text-center">Land-Locked Export Costs</h2>
            <p className="text-center text-gray-600 mt-4 mb-8">
              Why partner with us? We mitigate the massive cost disparity for land-locked trade.
            </p>
            <div className="overflow-hidden rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-blue-700 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Exporter Type</th>
                    <th className="px-6 py-4 text-left font-semibold">Avg. Cost per Container</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="hover:bg-blue-50 transition">
                    <td className="px-6 py-4 font-medium text-gray-900 italic">Land-Locked Exporter</td>
                    <td className="px-6 py-4 font-bold text-red-600">$3,204</td>
                  </tr>
                  <tr className="hover:bg-blue-50 transition">
                    <td className="px-6 py-4 font-medium text-gray-900">Transit Country Exporter</td>
                    <td className="px-6 py-4 font-bold text-green-600">$1,268</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}

// Small helper component for cleaner code
function ServiceCard({ img, title, desc }: { img: string, title: string, desc: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all"
    >
      <div className="relative h-56 w-full">
        <Image src={img} alt={title} fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
      </div>
      <div className="p-8">
        <h3 className="text-xl font-bold text-blue-800">{title}</h3>
        <p className="mt-3 text-gray-600 leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
}