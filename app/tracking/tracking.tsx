// app/tracking/page.tsx
export default function TrackingPage() {
  return (
    <section className="py-20">
      <div className="max-w-xl mx-auto px-6">
        <h1 className="text-3xl font-bold mb-6">Track Your Cargo</h1>

        <input
          type="text"
          placeholder="Tracking Number / BL / Container No"
          className="w-full border border-gray-300 p-3 rounded mb-4"
        />

        <button className="w-full bg-blue-600 text-white p-3 rounded">
          Track Shipment
        </button>
      </div>
    </section>
  );
}
