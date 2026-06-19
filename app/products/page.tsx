"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import ProductCard from "@/components/products/ProductCard";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

type MarketplaceProduct = {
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
};

export default function ProductsPage() {
  const [products, setProducts] = useState<MarketplaceProduct[]>([]);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 6;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_URL}/api/products`);

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((product) => product.category)))],
    [products]
  );

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        product.title.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery) ||
        product.sellerName.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [products, query, selectedCategory]);

  const paginatedProducts = useMemo(() => {
    const startIndex = (page - 1) * pageSize;
    return filteredProducts.slice(startIndex, startIndex + pageSize);
  }, [filteredProducts, page]);

  const pageCount = Math.max(1, Math.ceil(filteredProducts.length / pageSize));

  return (
    <main className="min-h-screen bg-[#fff8d6] text-slate-900">
      <section className="border-b border-yellow-300/60 bg-[#fff7b0]">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-yellow-700">Catalog</p>
              <h1 className="mt-2 text-4xl font-semibold text-slate-900">Marketplace</h1>
              <p className="mt-3 max-w-2xl text-slate-600">
                Browse approved web applications from trusted sellers, with filters, search, and product details.
              </p>
            </div>
            <div className="rounded-xl border border-yellow-200 bg-white px-4 py-3 shadow-sm">
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400 md:w-80"
                placeholder="Search web apps, categories, or sellers"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map((tag) => (
            <button
              key={tag}
              onClick={() => {
                setSelectedCategory(tag);
                setPage(1);
              }}
              className={`rounded-full px-4 py-2 text-sm font-medium ${
                tag === selectedCategory
                  ? "bg-yellow-500 text-slate-900"
                  : "bg-white text-slate-600"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: pageSize }).map((_, index) => (
              <div key={index} className="animate-pulse rounded-3xl border border-yellow-200 bg-white p-6">
                <div className="mb-5 h-48 rounded-2xl bg-slate-200" />
                <div className="h-4 w-2/5 rounded-full bg-slate-200" />
                <div className="mt-4 h-4 w-1/2 rounded-full bg-slate-200" />
                <div className="mt-4 flex gap-2">
                  <div className="h-8 w-20 rounded-full bg-slate-200" />
                  <div className="h-8 w-20 rounded-full bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center text-red-700">
            {error}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-yellow-200 bg-white p-10 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-yellow-50 text-2xl">🛒</div>
            <h2 className="mt-6 text-3xl font-semibold text-slate-900">No Products Available</h2>
            <p className="mt-4 text-slate-600">
              There are currently no web applications available for purchase. Check back later or explore featured sellers.
            </p>
            <Link
              href="/"
              className="mt-8 inline-flex rounded-full bg-yellow-500 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-yellow-400"
            >
              Back to Home
            </Link>
          </div>
        ) : (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {paginatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-yellow-200 bg-white px-6 py-5 shadow-sm">
              <p className="text-sm text-slate-600">
                Showing {paginatedProducts.length} of {filteredProducts.length} approved products.
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                  disabled={page === 1}
                  className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="text-sm text-slate-600">
                  Page {page} of {pageCount}
                </span>
                <button
                  type="button"
                  onClick={() => setPage((prev) => Math.min(prev + 1, pageCount))}
                  disabled={page === pageCount}
                  className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </section>
    </main>
  );
}
