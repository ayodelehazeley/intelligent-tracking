"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react"; // npm install lucide-react
import CTA from "@/components/CTA";

export default function Home() {
  const [shipments, setShipments] = useState(0);
  const [locations, setLocations] = useState(0);

  // Synchronized Counter Logic
  useEffect(() => {
    const shipmentTarget = 3500;
    const locationTarget = 20;
    const duration = 2000;
    const frameRate = 1000 / 60;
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
    <main className="font-sans overflow-x-hidden w-full relative bg-white">
      
      {/* 1. Hero Section */}
      <section className="relative w-full h-[750px] md:h-screen overflow-hidden">
        <Image
          src="/images/hero.png"
          alt="Global Shipping Port"
          fill
          className="object-cover object-center scale-105 animate-slow-zoom"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-blue-900/40"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <motion.h1
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-7xl font-extrabold text-white leading-tight drop-shadow-2xl max-w-6xl"
          >
            Intelligent Tracking Limited: <br/> 
            <span className="text-blue-400 italic">Redefining</span> Maritime Compliance
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-8 text-lg md:text-2xl text-gray-100 max-w-3xl mx-auto font-light leading-relaxed"
          >
            The official gatekeeper for CTN & ACD issuance. We bridge the gap between complex port regulations and your supply chain's success.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 flex flex-col sm:flex-row justify-center gap-6"
          >
            <a href="/ctn" className="px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all hover:scale-105">
              Apply for CTN Now
            </a>
            <a href="/services" className="px-10 py-5 border-2 border-white/50 backdrop-blur-sm text-white font-bold rounded-xl hover:bg-white hover:text-blue-900 transition-all">
              Our Methodology
            </a>
          </motion.div>
        </div>
      </section>

      {/* 2. Urgency Banner */}
      <div className="relative z-20 -mt-8 overflow-hidden">
        <motion.div
          animate={{ x: ["-100%", "100%"] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="absolute inset-0 opacity-10 bg-white skew-x-12"
        />
        <motion.section
          animate={{ scale: [1, 1.01, 1] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="bg-red-600 text-white py-6 text-center font-black text-sm md:text-lg tracking-wider uppercase shadow-xl"
        >
          🚨 Alert: Liberia CTN Validation must be completed 5 Days Prior to Vessel Arrival.
        </motion.section>
      </div>

      {/* 3. NEW: The "Bold" Middle Section (Technical Narrative) */}
      <section className="relative py-32 overflow-hidden">
        {/* Abstract Background Textures */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-20 right-0 w-96 h-96 bg-blue-100 rounded-full blur-[120px] opacity-50" />
          <div className="absolute bottom-20 left-0 w-72 h-72 bg-blue-50 rounded-full blur-[100px] opacity-50" />
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none" 
               style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000033' fill-opacity='1'%3E%3Cpath d='M40 40c0-11.046-8.954-20-20-20S0 28.954 0 40s8.954 20 20 20 20-8.954 20-20zm40 0c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} 
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            {/* Left Image Stack */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl transform rotate-2">
                <Image src="/images/logistics.jpg" alt="Port Operations" width={700} height={500} className="object-cover h-[500px]" />
                <div className="absolute inset-0 bg-blue-900/20 hover:bg-transparent transition-colors duration-500" />
              </div>
              {/* GTMS Floating Card */}
              <motion.div 
                initial={{ y: 20 }}
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute -bottom-10 -right-6 md:right-0 z-20 bg-white p-8 rounded-2xl shadow-2xl border border-blue-50 max-w-[280px]"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">IT</div>
                  <span className="text-blue-900 font-bold uppercase text-xs tracking-tighter">Verified Partner</span>
                </div>
                <h4 className="text-blue-950 font-black text-xl leading-tight">GTMS Lib Ecosystem Owner</h4>
                <p className="text-gray-500 text-xs mt-2 font-medium italic">Direct Digital Integration with Port Authorities</p>
              </motion.div>
            </motion.div>

            {/* Right Content */}
            <div className="lg:w-1/2 space-y-10">
              <div>
                <span className="text-blue-600 font-black uppercase tracking-widest text-xs px-3 py-1 bg-blue-50 rounded-full">Official Compliance</span>
                <h2 className="text-4xl md:text-6xl font-extrabold text-blue-950 mt-6 leading-[1.1]">
                  Eliminating the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-400">Friction</span> of Global Freight.
                </h2>
                <p className="text-gray-600 mt-8 text-xl font-light leading-relaxed">
                  We don't just track cargo—we engineer logistics solutions for the world’s most challenging trade regions. 
                </p>
              </div>

              <div className="grid gap-6">
                <div className="flex items-start gap-4 p-4 rounded-2xl transition hover:bg-blue-50 group">
                  <CheckCircle2 className="text-blue-600 mt-1 group-hover:scale-110 transition-transform" />
                  <div>
                    <h4 className="text-blue-950 font-bold text-lg">Official CTN/ACD Authority</h4>
                    <p className="text-gray-500 text-sm">Owner of the GTMS platform facilitating direct electronic cargo tracking notes.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-2xl transition hover:bg-blue-50 group">
                  <CheckCircle2 className="text-blue-600 mt-1 group-hover:scale-110 transition-transform" />
                  <div>
                    <h4 className="text-blue-950 font-bold text-lg">LDC Cost Optimization</h4>
                    <p className="text-gray-500 text-sm">We reduce the $1,900+ price gap for land-locked developing countries.</p>
                  </div>
                </div>
              </div>

              <motion.button 
                whileHover={{ x: 10 }}
                className="flex items-center gap-3 text-blue-700 font-black tracking-tight text-lg group"
              >
                View Documentation Requirements <ArrowRight className="group-hover:text-blue-500" />
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Stats Section (Floating Cards) */}
      <section className="py-24 bg-blue-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          <StatCard label="Validated Cargo" value={`${shipments}+`} />
          <StatCard label="Safety Compliance" value="100%" />
          <StatCard label="Global Availability" value="24/7" />
          <StatCard label="Strategic Hubs" value={`${locations}+`} />
        </div>
      </section>

      {/* 5. Cost Comparison Table */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-gradient-to-br from-blue-900 to-blue-800 p-[1px] rounded-[2rem] shadow-2xl">
            <div className="bg-white rounded-[2rem] p-8 md:p-12">
              <h2 className="text-3xl font-black text-blue-950 text-center">Land-Locked Export Efficiency</h2>
              <p className="text-center text-gray-500 mt-4 mb-10 max-w-lg mx-auto leading-relaxed">
                As per World Bank reports, land-locked exporters face extreme overhead. We optimize this chain.
              </p>
              <div className="overflow-hidden rounded-xl border border-gray-100 shadow-inner">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="px-6 py-5 font-bold text-blue-900">Entity Type</th>
                      <th className="px-6 py-5 font-bold text-blue-900">Avg. Cost per Container</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr className="hover:bg-red-50/30 transition">
                      <td className="px-6 py-5 font-medium text-gray-700 italic">Land-Locked Exporter</td>
                      <td className="px-6 py-5 font-black text-red-600">$3,204</td>
                    </tr>
                    <tr className="hover:bg-green-50/30 transition">
                      <td className="px-6 py-5 font-medium text-gray-700">Transit Country Exporter</td>
                      <td className="px-6 py-5 font-black text-green-600">$1,268</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      className="bg-white/5 backdrop-blur-lg border border-white/10 p-10 rounded-3xl hover:bg-white/10 transition-all text-center"
    >
      <h3 className="text-5xl font-black text-blue-400 mb-2">{value}</h3>
      <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">{label}</p>
    </motion.div>
  );
}