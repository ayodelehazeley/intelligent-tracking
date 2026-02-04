// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="border-t py-6">
      <div className="max-w-7xl mx-auto px-6 text-center text-gray-500">
        © {new Date().getFullYear()} Intelligent Tracking. All rights reserved.
      </div>
    </footer>
  );
}
