"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

type ProductDetails = {
  id: string | number;
  title: string;
  category: string;
  price: number;
  rating: number;
  sellerName: string;
  thumbnail: string;
  description: string;
  technologies: string[];
  demoUrl?: string;
  documentation?: string;
  images: string[];
};

export default function ProductDetailsPage({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<ProductDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_URL}/api/products/${params.id}`);

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [params.id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#fff8d6] px-6 py-16">
        <div className="mx-auto max-w-4xl rounded-3xl border border-yellow-200 bg-white p-10 text-center text-slate-600">
          Loading product details...
        </div>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="min-h-screen bg-[#fff8d6] px-6 py-16">
        <div className="mx-auto max-w-4xl rounded-3xl border border-red-200 bg-red-50 p-10 text-center text-red-700">
          {error || "Product not found"}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fff8d6] text-slate-900">
      <section className="border-b border-yellow-300/60 bg-[#fff7b0]">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_0.9fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-yellow-700">{product.category}</p>
              <h1 className="mt-3 text-4xl font-semibold text-slate-900">{product.title}</h1>
              <p className="mt-4 max-w-2xl text-slate-600">{product.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {product.technologies.map((tech) => (
                  <span key={tech} className="rounded-full border border-yellow-200 bg-white px-3 py-1 text-sm text-slate-700">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <aside className="rounded-3xl border border-yellow-200 bg-white p-8 shadow-sm">
              <div>
                <p className="text-sm text-slate-500">Seller</p>
                <p className="mt-2 text-xl font-semibold text-slate-900">{product.sellerName}</p>
              </div>
              <div className="mt-6 grid gap-4">
                <div>
                  <p className="text-sm text-slate-500">Price</p>
                  <p className="mt-2 text-3xl font-semibold text-slate-900">₹{product.price.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Rating</p>
                  <p className="mt-2 text-xl font-semibold text-slate-900">★ {product.rating.toFixed(1)}</p>
                </div>
                {product.documentation && (
                  <div>
                    <p className="text-sm text-slate-500">Documentation</p>
                    <a
                      href={product.documentation}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex text-sm font-semibold text-yellow-700 hover:text-yellow-600"
                    >
                      View docs
                    </a>
                  </div>
                )}
              </div>
              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={product.demoUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full justify-center rounded-2xl bg-yellow-500 px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-yellow-400"
                >
                  Open Live Demo
                </a>
                <Link
                  href={`/checkout?productId=${product.id}`}
                  className="inline-flex w-full justify-center rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-yellow-50"
                >
                  Purchase Product
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">Product Images</h2>
              <div className="mt-6 grid gap-4 lg:grid-cols-2">
                {product.images.map((image) => (
                  <img key={image} src={image} alt={product.title} className="h-72 w-full rounded-3xl object-cover" />
                ))}
              </div>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">About this product</h2>
              <p className="mt-4 text-slate-600">{product.description}</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">Technology Stack</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {product.technologies.map((tech) => (
                  <span key={tech} className="rounded-full border border-yellow-200 bg-yellow-50 px-3 py-1 text-sm text-slate-700">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">Documentation</h3>
              <p className="mt-3 text-slate-600">Detailed product documentation is available for buyers and developers.</p>
              {product.documentation ? (
                <a
                  href={product.documentation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-900"
                >
                  Open documentation
                </a>
              ) : (
                <p className="mt-4 text-sm text-slate-500">No documentation URL provided.</p>
              )}
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">Reviews</h3>
              <p className="mt-3 text-slate-600">Reviews will appear here once customers start buying and rating this product.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
