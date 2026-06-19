"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

type Product = {
  id: number;
  title: string;
  price: number;
  seller: string;
  category: string;
  rating: number;
  technologies: string[];
  description: string;
  image: string;
  demoUrl?: string;
};

export default function ProductPage({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<Product | null>(null);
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
        <div className="mx-auto max-w-4xl rounded-2xl border border-yellow-200 bg-white p-10 text-center text-slate-600">
          Loading product details...
        </div>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="min-h-screen bg-[#fff8d6] px-6 py-16">
        <div className="mx-auto max-w-4xl rounded-2xl border border-red-200 bg-red-50 p-10 text-center text-red-700">
          {error || "Product not found"}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fff8d6] text-slate-900">
      <section className="border-b border-yellow-300/60 bg-[#fff7b0]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr]">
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
            <div className="rounded-2xl border border-yellow-200 bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">Developer</p>
              <p className="mt-1 text-xl font-semibold text-slate-900">{product.seller}</p>
              <div className="mt-6 flex items-end justify-between">
                <div>
                  <p className="text-sm text-slate-500">Price</p>
                  <p className="mt-1 text-3xl font-semibold text-slate-900">₹{product.price.toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-500">Rating</p>
                  <p className="mt-1 text-xl font-semibold text-slate-900">★ {product.rating}</p>
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <Link
                  href={`/checkout?productId=${product.id}`}
                  className="inline-flex flex-1 justify-center rounded-xl bg-yellow-500 px-4 py-3 font-medium text-slate-900 hover:bg-yellow-400"
                >
                  Buy now
                </Link>
                <a
                  href={product.demoUrl || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex justify-center rounded-xl border border-slate-300 px-4 py-3 font-medium text-slate-800 hover:bg-slate-50"
                >
                  Live demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <img
          src={product.image}
          alt={product.title}
          className="h-[420px] w-full rounded-2xl object-cover"
        />
      </section>
    </main>
  );
}