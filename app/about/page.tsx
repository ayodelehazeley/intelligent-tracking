// app/about/page.tsx
export default function About() {
  return (
    <main className="py-24 bg-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-900">
          Your Global Partner with Local African Expertise
        </h1>
        <p className="mt-6 text-lg md:text-xl text-slate-700 max-w-4xl">
          Intelligent Tracking Limited is a consultancy powerhouse specializing in international trade facilitation.
          Our leadership team brings decades of experience across West African trade corridors, ports, and customs authorities.
        </p>
        <p className="mt-6 text-slate-700 max-w-4xl">
          We serve as a strategic partner for SMEs lacking the internal capacity to navigate evolving customs landscapes.
          Our mission is to make global trade competitive, compliant, and cost-effective.
        </p>
      </div>
    </main>
  );
}
