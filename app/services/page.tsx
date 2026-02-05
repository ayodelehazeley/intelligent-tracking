"use client";
import { motion } from "framer-motion";
import { 
  Ship, 
  Anchor, 
  FileText, 
  Truck, 
  Globe, 
  Cpu, 
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import CTA from "@/components/CTA";

export default function Services() {
  const allServices = [
    {
      title: "Shipping Solutions",
      icon: <Ship className="w-8 h-8" />,
      color: "blue",
      details: "Global integrated shipping network ensuring timely delivery. We handle bulk, containerized, and specialized project cargo with real-time AIS monitoring.",
      features: ["Vessel Chartering", "Route Optimization", "Live AIS Tracking"]
    },
    {
      title: "Port Management",
      icon: <Anchor className="w-8 h-8" />,
      color: "indigo",
      details: "Expert agency services for ports utilizing pre-arrival assessment regimes and ISPS-compliant safety frameworks to reduce vessel turnaround.",
      features: ["SOP Development", "Berth Planning", "Stevedoring Oversight"]
    },
    {
      title: "Documentation Services",
      icon: <FileText className="w-8 h-8" />,
      color: "cyan",
      details: "Customized operational manuals and export/import certification. We handle the complex administrative 'red tape' so your cargo never stops.",
      features: ["Manifest Filing", "Certificate of Origin", "Customs Brokerage"]
    },
    {
      title: "LDC Freight Services",
      icon: <Truck className="w-8 h-8" />,
      color: "emerald",
      details: "Specialized logistics for land-locked developing countries (LDCs). We bridge the cost gap through corridor coordination and border alignment.",
      features: ["Transit Documentation", "Corridor Security", "Multimodal Links"]
    },
    {
      title: "Terminal Handling",
      icon: <Globe className="w-8 h-8" />,
      color: "violet",
      details: "Hassle-free consultancy and SOP development for port terminal safety. Maximizing throughput while maintaining 100% safety compliance.",
      features: ["Yard Management", "Equipment Audits", "Safety Training"]
    },
    {
      title: "GTMS Ecosystem",
      icon: <Cpu className="w-8 h-8" />,
      color: "rose",
      details: "Proprietary digital platform connecting CTN issuance directly to port authorities. A single source of truth for maritime compliance.",
      features: ["API Integration", "Real-time Validation", "Digital Ledger"]
    },
  ];

  return (
    <main className="bg-white font-sans">
      {/* 1. Services Hero */}
      <section className="relative pt-32 pb-20 bg-blue-950 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500 rounded-full blur-[120px]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="h-px w-12 bg-blue-400"></span>
            <span className="text-blue-400 font-bold uppercase tracking-widest text-sm">Full Capabilities</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-white leading-tight max-w-4xl"
          >
            A Multi-Modal <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Logistics Hub</span>
          </motion.h1>
        </div>
      </section>

      {/* 2. Detailed Service Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {allServices.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group border-b border-gray-100 pb-12"
              >
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className={`p-5 rounded-2xl bg-gray-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500`}>
                    {service.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl font-black text-blue-950 mb-4 flex items-center gap-3">
                      {service.title}
                      <ArrowRight className="opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all text-blue-500" />
                    </h3>
                    <p className="text-gray-600 text-lg leading-relaxed mb-6">
                      {service.details}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2 text-sm font-bold text-blue-900/70">
                          <CheckCircle2 size={16} className="text-blue-500" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The LDC Cost Comparison (Specific Value Section) */}
      <section className="py-24 bg-blue-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-2xl border border-blue-100 flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-black text-blue-950 mb-6 italic">The $1,900 Reality.</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Land-locked exporters in West Africa face a significant cost disparity. Our <strong>LDC Freight Services</strong> are designed to solve the specific bottlenecks at transit borders that cause these price hikes.
              </p>
              <div className="space-y-4">
                 <div className="w-full bg-gray-100 h-12 rounded-full overflow-hidden relative">
                    <div className="absolute inset-y-0 left-0 bg-red-500 w-[100%] flex items-center px-6 text-white font-bold text-xs uppercase">Land-Locked: $3,204</div>
                 </div>
                 <div className="w-full bg-gray-100 h-12 rounded-full overflow-hidden relative">
                    <div className="absolute inset-y-0 left-0 bg-blue-600 w-[40%] flex items-center px-6 text-white font-bold text-xs uppercase">Transit Country: $1,268</div>
                 </div>
              </div>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-4">
              <div className="p-8 bg-blue-900 rounded-[2rem] text-white text-center">
                <h4 className="text-4xl font-black mb-2">30%</h4>
                <p className="text-xs font-bold uppercase tracking-widest opacity-60">Avg. Delay Reduction</p>
              </div>
              <div className="p-8 bg-blue-600 rounded-[2rem] text-white text-center">
                <h4 className="text-4xl font-black mb-2">100%</h4>
                <p className="text-xs font-bold uppercase tracking-widest opacity-60">Audit Compliance</p>
              </div>
              <div className="p-8 bg-blue-500 rounded-[2rem] text-white text-center col-span-2">
                <h4 className="text-4xl font-black mb-2">GTMS-Integrated</h4>
                <p className="text-xs font-bold uppercase tracking-widest opacity-60">Real-time Port Authority Connection</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}