import Link from "next/link";
import { ShoppingCart, CloudUpload } from "lucide-react";

const featuredProducts = [
  {
    id: 1,
    title: "PulseCart Ecommerce Suite",
    category: "E-commerce",
    price: 12999,
    rating: 4.8,
    seller: "Nova Studio",
    image:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "EduFlow School Management",
    category: "School Management",
    price: 8999,
    rating: 4.7,
    seller: "Kite Labs",
    image:
      "https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "CareHive Hospital System",
    category: "Hospital Management",
    price: 15999,
    rating: 4.9,
    seller: "HealthMint",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#fff8d6] text-slate-900">
      <section className="relative overflow-hidden border-b border-yellow-300/60 bg-gradient-to-br from-[#fff7b0] via-[#fff8d6] to-white">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-yellow-400 bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-800">
              Marketplace for ready-made web apps
            </span>
            <h1 className="mt-6 text-5xl font-semibold tracking-tight text-slate-900 sm:text-6xl">
              Buy, demo, and launch complete web applications.
            </h1>
            <p className="mt-6 text-lg text-slate-600">
              Explore vetted SaaS products, management systems, and e-commerce platforms with live previews and direct developer purchase.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/products" className="rounded-xl bg-yellow-500 px-6 py-3 font-medium text-slate-900 transition hover:bg-yellow-400">
                Browse Marketplace
              </Link>
              <Link href="/seller" className="rounded-xl border border-slate-300 px-6 py-3 font-medium text-slate-800 transition hover:bg-white">
                Become a Seller
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-yellow-700">Choose an action</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">Buy or Sell Web Applications Easily</h2>
          <p className="mt-4 text-slate-600">Quickly browse marketplace listings or upload your app to reach customers worldwide.</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 items-stretch">
          <Link href="/products" className="group">
            <div className="h-full flex flex-col justify-between gap-6 rounded-2xl bg-white border border-yellow-100 p-8 shadow-sm transition-transform transform hover:-translate-y-3 hover:shadow-2xl duration-300">
              <div>
                <div className="inline-flex items-center justify-center rounded-full bg-yellow-50 p-3">
                  <ShoppingCart className="h-8 w-8 text-yellow-500" />
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-slate-900">Buy Product</h3>
                <p className="mt-3 text-sm text-slate-600">Browse and purchase ready-made web applications from verified developers.</p>
              </div>
              <div>
                <span className="inline-flex rounded-full bg-yellow-500 px-6 py-3 text-sm font-semibold text-slate-900 transition-colors duration-200 group-hover:bg-yellow-400">Explore Marketplace</span>
              </div>
            </div>
          </Link>

          <Link href="/seller/upload" className="group">
            <div className="h-full flex flex-col justify-between gap-6 rounded-2xl bg-white border border-yellow-100 p-8 shadow-sm transition-transform transform hover:-translate-y-3 hover:shadow-2xl duration-300">
              <div>
                <div className="inline-flex items-center justify-center rounded-full bg-yellow-50 p-3">
                  <CloudUpload className="h-8 w-8 text-yellow-500" />
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-slate-900">Upload a Product</h3>
                <p className="mt-3 text-sm text-slate-600">Sell your web application and reach potential clients worldwide.</p>
              </div>
              <div>
                <span className="inline-flex rounded-full bg-yellow-500 px-6 py-3 text-sm font-semibold text-slate-900 transition-colors duration-200 group-hover:bg-yellow-400">Start Selling</span>
              </div>
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
}
