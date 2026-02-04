// app/contact/page.tsx
export default function ContactPage() {
  return (
    <section className="py-20">
      <div className="max-w-xl mx-auto px-6">
        <h1 className="text-3xl font-bold mb-6">Contact Us</h1>

        <form className="space-y-4">
          <input className="w-full border p-3 rounded" placeholder="Full Name" />
          <input className="w-full border p-3 rounded" placeholder="Email" />
          <textarea
            className="w-full border p-3 rounded"
            placeholder="Your Message"
            rows={5}
          />

          <button className="w-full bg-blue-600 text-white p-3 rounded">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
