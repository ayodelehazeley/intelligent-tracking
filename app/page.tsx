"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { 
  ArrowRight, 
  CheckCircle2, 
  Ship, 
  Anchor, 
  FileText, 
  Truck, 
  Globe, 
  Cpu, 
  MapPin 
} from "lucide-react";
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

  const services = [
    {
      title: "Shipping Solutions",
      desc: "Global integrated shipping network ensuring timely delivery at affordable costs.",
      icon: <Ship className="w-8 h-8" />,
    },
    {
      title: "Port Management",
      desc: "Expert agency services for ports utilizing pre-arrival assessment regimes.",
      icon: <Anchor className="w-8 h-8" />,
    },
    {
      title: "Documentation Services",
      desc: "Customized operational manuals and export/import certification experts.",
      icon: <FileText className="w-8 h-8" />,
    },
    {
      title: "LDC Freight Services",
      desc: "Specialized logistics for land-locked countries and border agency cooperation.",
      icon: <Truck className="w-8 h-8" />,
    },
    {
      title: "Terminal Handling",
      desc: "Hassle-free consultancy and SOP development for port terminal safety.",
      icon: <Globe className="w-8 h-8" />,
    },
    {
      title: "GTMS Ecosystem",
      desc: "Proprietary digital platform for real-time cargo tracking and validation.",
      icon: <Cpu className="w-8 h-8" />,
    },
  ];

  const countries = [
    { name: "Liberia", flag: "🇱🇷", region: "West Africa" },
    { name: "Sierra Leone", flag: "🇸🇱", region: "West Africa" },
    { name: "The Gambia", flag: "🇬🇲", region: "West Africa" },
  ];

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
            <a href="/ctn" className="px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all hover:scale-105 text-center">
              Apply for CTN Now
            </a>
            <a href="/services" className="px-10 py-5 border-2 border-white/50 backdrop-blur-sm text-white font-bold rounded-xl hover:bg-white hover:text-blue-900 transition-all text-center">
              Our Methodology
            </a>
          </motion.div>
        </div>
      </section>

      {/* 2. Urgency Banner */}
      <div className="relative z-20 -mt-8 overflow-hidden">
        <motion.section
          animate={{ scale: [1, 1.01, 1] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="bg-red-600 text-white py-6 text-center font-black text-sm md:text-lg tracking-wider uppercase shadow-xl px-4"
        >
          🚨 Alert: Liberia CTN Validation must be completed 5 Days Prior to Vessel Arrival.
        </motion.section>
      </div>

      {/* 3. Services Grid Section */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-3">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-black text-blue-950">Comprehensive Logistics Hub</h3>
          <div className="h-1.5 w-24 bg-blue-600 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group p-10 bg-gray-50 rounded-3xl border border-transparent hover:border-blue-200 hover:bg-white hover:shadow-2xl transition-all duration-300"
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-blue-900 mt-6">{service.title}</h4>
              <p className="text-gray-600 mt-3 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. Highlighted Countries (Official CTN Section) */}
      <section className="py-24 bg-blue-950 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
            <Globe size={400} />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="lg:w-1/2">
              <h2 className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-4">Core Markets</h2>
              <h3 className="text-4xl md:text-5xl font-black mb-6">Official CTN Authorities</h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                Intelligent Tracking Limited is the authorized provider for Cargo Tracking Notes (CTN) and Advanced Cargo Declaration (ACD) in our primary West African hubs. We ensure seamless entry into:
              </p>
              <div className="flex gap-4">
                <a href="/ctn" className="bg-blue-600 hover:bg-blue-500 px-8 py-4 rounded-xl font-bold transition flex items-center gap-2">
                  Apply for Certificate <ArrowRight size={20} />
                </a>
              </div>
            </div>

            <div className="lg:w-1/2 grid grid-cols-1 gap-4 w-full">
              {countries.map((country, idx) => (
                <motion.div 
                  key={country.name}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center justify-between p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl hover:bg-white/10 transition group"
                >
                  <div className="flex items-center gap-6">
                    <span className="text-4xl group-hover:scale-125 transition-transform">{country.flag}</span>
                    <div>
                      <h4 className="text-xl font-bold">{country.name}</h4>
                      <p className="text-blue-400 text-sm font-medium">{country.region}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full uppercase">
                    <MapPin size={12} /> Active Hub
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Stats Section */}
      <section className="py-24 bg-gray-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          <StatCard label="Validated Cargo" value={`${shipments}+`} />
          <StatCard label="Safety Compliance" value="100%" />
          <StatCard label="Global Availability" value="24/7" />
          <StatCard label="Strategic Hubs" value={`${locations}+`} />
        </div>
      </section>

      {/* 6. Technical Narrative (Friction Section) */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                <Image src="/images/logistics.jpg" alt="Port Operations" width={700} height={500} className="object-cover h-[500px]" />
              </div>
              <div className="absolute -bottom-10 -right-6 z-20 bg-white p-8 rounded-2xl shadow-2xl border border-blue-50 max-w-[280px] hidden md:block">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">IT</div>
                  <span className="text-blue-900 font-bold uppercase text-xs tracking-tighter">Verified Partner</span>
                </div>
                <h4 className="text-blue-950 font-black text-xl leading-tight">GTMS Lib Ecosystem Owner</h4>
              </div>
            </motion.div>

            <div className="lg:w-1/2 space-y-10">
              <h2 className="text-4xl md:text-6xl font-extrabold text-blue-950 leading-[1.1]">
                Eliminating the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-400">Friction</span> of Global Freight.
              </h2>
              <div className="grid gap-6">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="text-blue-600 mt-1 shrink-0" />
                  <p className="text-gray-600 text-lg">Owner of the GTMS platform facilitating direct electronic cargo tracking notes.</p>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="text-blue-600 mt-1 shrink-0" />
                  <p className="text-gray-600 text-lg">Official mandate to reduce the cost gap for land-locked developing countries.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Cost Comparison Table */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-xl border border-gray-100">
            <h2 className="text-3xl font-black text-blue-950 text-center mb-10">Land-Locked Export Efficiency</h2>
            <div className="overflow-hidden rounded-xl border border-gray-100">
              <table className="w-full text-left">
                <thead className="bg-blue-900 text-white">
                  <tr>
                    <th className="px-6 py-5 font-bold">Entity Type</th>
                    <th className="px-6 py-5 font-bold">Avg. Cost per Container</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="px-6 py-5 font-medium text-gray-700 italic">Land-Locked Exporter</td>
                    <td className="px-6 py-5 font-black text-red-600">$3,204</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-5 font-medium text-gray-700">Transit Country Exporter</td>
                    <td className="px-6 py-5 font-black text-green-600">$1,268</td>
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

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      className="bg-white border border-gray-100 p-10 rounded-3xl shadow-sm hover:shadow-md transition-all text-center"
    >
      <h3 className="text-5xl font-black text-blue-600 mb-2">{value}</h3>
      <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">{label}</p>
    </motion.div>
  );
}