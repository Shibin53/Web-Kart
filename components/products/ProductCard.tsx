"use client";

import Link from "next/link";
import { ExternalLink, Star } from "lucide-react";

type ProductCardProps = {
  product: {
    id: string | number;
    title: string;
    category: string;
    sellerName: string;
    price: number;
    rating: number;
    thumbnail: string;
    description: string;
    technologies: string[];
    demoUrl?: string;
  };
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-yellow-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-56 w-full object-cover"
      />
      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between text-sm text-slate-500">
          <span className="font-semibold text-slate-700">{product.category}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-yellow-50 px-3 py-1 text-sm text-yellow-700">
            <Star className="h-4 w-4" /> {product.rating.toFixed(1)}
          </span>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-slate-900">{product.title}</h3>
          <p className="mt-2 max-h-16 overflow-hidden text-sm text-slate-600">{product.description}</p>
        </div>
        <div className="space-y-2">
          <p className="text-sm text-slate-500">by {product.sellerName}</p>
          <p className="text-xl font-semibold text-slate-900">₹{product.price.toLocaleString()}</p>
          <div className="flex flex-wrap gap-2 text-xs text-slate-600">
            {product.technologies.slice(0, 4).map((tech) => (
              <span key={tech} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1">
                {tech}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <a
            href={product.demoUrl || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-w-[140px] items-center justify-center rounded-2xl bg-yellow-500 px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-yellow-400"
          >
            Live Demo
            <ExternalLink className="ml-2 h-4 w-4" />
          </a>
          <Link
            href={`/products/${product.id}`}
            className="inline-flex min-w-[140px] items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:border-yellow-300 hover:bg-yellow-50"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
