"use client";

export default function Hero() {
  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h1 className="text-5xl font-bold mb-6">
          CTN & Cargo Tracking Solutions
        </h1>
        <p className="text-gray-600 text-lg mb-8">
          Compliant Cargo Tracking Note services and real-time shipment visibility.
        </p>

        <div className="flex justify-center gap-4">
          <a href="/ctn" className="bg-blue-600 text-white px-6 py-3 rounded-lg">
            Get CTN
          </a>
          <a href="/tracking" className="border px-6 py-3 rounded-lg">
            Track Cargo
          </a>
        </div>
      </div>
    </section>
  );
}
