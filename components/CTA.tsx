"use client";

export default function CTA() {
  return (
    <section className="bg-blue-600 text-white py-16">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to get your CTN?
        </h2>
        <p className="mb-6">
          Start your CTN application or speak with our compliance team today.
        </p>
        <a
          href="/contact"
          className="bg-white text-blue-600 px-6 py-3 rounded-lg"
        >
          Contact Us
        </a>
      </div>
    </section>
  );
}
