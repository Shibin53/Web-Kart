"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

type Product = {
  id: number;
  title: string;
  price: number;
  seller: string;
};

function CheckoutContent() {
  const searchParams = useSearchParams();
  const productId = searchParams.get("productId");

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(Boolean(productId));
  const [error, setError] = useState("");

  useEffect(() => {
    if (!productId) {
      setProduct(null);
      setLoading(false);
      return;
    }

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_URL}/api/products/${productId}`);

        if (!response.ok) {
          throw new Error("Unable to fetch product details");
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
  }, [productId]);

  const tax = useMemo(() => (product ? Math.round(product.price * 0.1) : 0), [product]);
  const serviceFee = useMemo(() => (product ? 200 : 0), [product]);
  const total = useMemo(
    () => (product ? product.price + tax + serviceFee : 0),
    [product, tax, serviceFee]
  );

  return (
    <main className="min-h-screen bg-[#fff8d6] px-6 py-16">
      <div className="mx-auto max-w-6xl grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-3xl border border-yellow-200 bg-white p-8 shadow-sm">
          <p className="text-sm uppercase tracking-[0.3em] text-yellow-700">Checkout</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Complete your purchase</h1>

          {loading ? (
            <div className="mt-6 rounded-2xl bg-[#fffaf0] p-4 text-slate-600">Loading product details...</div>
          ) : error || !product ? (
            <div className="mt-6 rounded-2xl bg-red-50 p-4 text-red-700">
              {error || "No product selected for checkout."}
            </div>
          ) : (
            <>
              <div className="mt-6 rounded-2xl bg-[#fffaf0] p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-slate-900">{product.title}</p>
                    <p className="text-sm text-slate-500">By {product.seller}</p>
                  </div>
                  <p className="text-xl font-semibold text-slate-900">₹{product.price.toLocaleString()}</p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <label className="mb-1 block text-sm text-slate-600">Name on card</label>
                  <input className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-yellow-400" />
                </div>
                <div>
                  <label className="mb-1 block text-sm text-slate-600">Card number</label>
                  <input className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-yellow-400" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm text-slate-600">Expiry</label>
                    <input className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-yellow-400" />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm text-slate-600">CVV</label>
                    <input className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-yellow-400" />
                  </div>
                </div>
              </div>
            </>
          )}
        </section>

        <section className="rounded-3xl border border-yellow-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Order summary</h2>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <div className="flex justify-between">
              <span>Product</span>
              <span>{product ? `₹${product.price.toLocaleString()}` : "—"}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>{product ? `₹${tax.toLocaleString()}` : "—"}</span>
            </div>
            <div className="flex justify-between">
              <span>Service fee</span>
              <span>{product ? `₹${serviceFee.toLocaleString()}` : "—"}</span>
            </div>
          </div>
          <div className="mt-4 flex justify-between border-t border-slate-200 pt-4 text-lg font-semibold text-slate-900">
            <span>Total</span>
            <span>{product ? `₹${total.toLocaleString()}` : "—"}</span>
          </div>
          <button className="mt-6 w-full rounded-xl bg-yellow-500 px-4 py-3 font-semibold text-slate-900">
            Pay now
          </button>
        </section>
      </div>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#fff8d6] px-6 py-16"><div className="mx-auto max-w-6xl rounded-3xl border border-yellow-200 bg-white p-8 text-center text-slate-600">Loading checkout...</div></div>}>
      <CheckoutContent />
    </Suspense>
  );
}
