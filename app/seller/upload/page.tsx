"use client";

import { useState } from "react";
import Link from "next/link";

export default function SellerUploadPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [demoUrl, setDemoUrl] = useState("");
  const [showDemoPreview, setShowDemoPreview] = useState("");

  const [formData, setFormData] = useState({
    sellerName: "",
    sellerEmail: "",
    githubLink: "",
    productName: "",
    domain: "E-commerce",
    price: "",
    description: "",
    demoUrl: "",
  });

  const [files, setFiles] = useState({
    thumbnail: null as File | null,
    documentation: null as File | null,
    sourceCode: null as File | null,
    screenshots: [] as File[],
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files: uploadedFiles } = e.target;
    if (uploadedFiles && uploadedFiles.length > 0) {
      if (name === "screenshots") {
        setFiles((prev) => ({ ...prev, screenshots: Array.from(uploadedFiles) }));
      } else {
        setFiles((prev) => ({ ...prev, [name as keyof typeof files]: uploadedFiles[0] }));
      }
    }
  };

  const validateUrl = (url: string) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleShowDemo = () => {
    if (!formData.demoUrl) {
      setError("Please enter a demo URL");
      return;
    }
    if (!validateUrl(formData.demoUrl)) {
      setError("Invalid URL format");
      return;
    }
    setShowDemoPreview(formData.demoUrl);
    setError("");
    window.open(formData.demoUrl, "_blank");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    // Validate required fields
    if (!formData.sellerName || !formData.sellerEmail || !formData.productName || !formData.price || !formData.demoUrl) {
      setError("Please fill in all required fields");
      return;
    }

    if (!validateUrl(formData.demoUrl)) {
      setError("Please enter a valid demo URL");
      return;
    }

    if (!files.thumbnail) {
      setError("Please upload a thumbnail image");
      return;
    }

    setLoading(true);

    try {
      const uploadFormData = new FormData();
      uploadFormData.append("sellerName", formData.sellerName);
      uploadFormData.append("sellerEmail", formData.sellerEmail);
      uploadFormData.append("githubLink", formData.githubLink);
      uploadFormData.append("productName", formData.productName);
      uploadFormData.append("domain", formData.domain);
      uploadFormData.append("price", formData.price);
      uploadFormData.append("description", formData.description);
      uploadFormData.append("demoUrl", formData.demoUrl);

      if (files.thumbnail) uploadFormData.append("thumbnail", files.thumbnail);
      if (files.documentation) uploadFormData.append("documentation", files.documentation);
      if (files.sourceCode) uploadFormData.append("sourceCode", files.sourceCode);
      files.screenshots.forEach((file) => uploadFormData.append("screenshots", file));

      const response = await fetch("/api/products/upload", {
        method: "POST",
        body: uploadFormData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Upload failed");
      }

      setSuccess(true);
      setFormData({
        sellerName: "",
        sellerEmail: "",
        githubLink: "",
        productName: "",
        domain: "E-commerce",
        price: "",
        description: "",
        demoUrl: "",
      });
      setFiles({ thumbnail: null, documentation: null, sourceCode: null, screenshots: [] });

      setTimeout(() => {
        window.location.href = "/seller/dashboard";
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#fff8d6] text-slate-900">
      <section className="border-b border-yellow-300/60 bg-[#fff7b0]">
        <div className="mx-auto max-w-4xl px-6 py-12 lg:px-8">
          <h1 className="text-4xl font-semibold text-slate-900">Upload Your Web Application</h1>
          <p className="mt-3 text-slate-600">
            Fill in the details below to list your web application on Web Kart Marketplace.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-12 lg:px-8">
        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 rounded-2xl border border-green-200 bg-green-50 p-4 text-green-700">
            Product uploaded successfully! Redirecting to dashboard...
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Seller Information */}
          <div className="rounded-3xl border border-yellow-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Seller Information</h2>
            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Name of the Seller *
                </label>
                <input
                  type="text"
                  name="sellerName"
                  value={formData.sellerName}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-yellow-400"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="sellerEmail"
                  value={formData.sellerEmail}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-yellow-400"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  GitHub Profile Link
                </label>
                <input
                  type="url"
                  name="githubLink"
                  value={formData.githubLink}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-yellow-400"
                  placeholder="https://github.com/yourname"
                />
              </div>
            </div>
          </div>

          {/* Product Information */}
          <div className="rounded-3xl border border-yellow-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Product Information</h2>
            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Web Application Name *
                </label>
                <input
                  type="text"
                  name="productName"
                  value={formData.productName}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-yellow-400"
                  placeholder="e.g., PulseCart Ecommerce Suite"
                  required
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Domain / Category *
                  </label>
                  <select
                    name="domain"
                    value={formData.domain}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-yellow-400"
                    required
                  >
                    <option>E-commerce</option>
                    <option>School Management</option>
                    <option>Hospital Management</option>
                    <option>Inventory System</option>
                    <option>CRM</option>
                    <option>ERP</option>
                    <option>HRMS</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Price of the Product (₹) *
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-yellow-400"
                    placeholder="9999"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Short Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-yellow-400"
                  placeholder="Describe your web application..."
                  required
                />
              </div>
            </div>
          </div>

          {/* Demo Information */}
          <div className="rounded-3xl border border-yellow-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Demo Information</h2>
            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Live Demo Link *
                </label>
                <div className="flex gap-3">
                  <input
                    type="url"
                    name="demoUrl"
                    value={formData.demoUrl}
                    onChange={handleInputChange}
                    className="flex-1 rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-yellow-400"
                    placeholder="https://demo.example.com"
                    required
                  />
                  <button
                    type="button"
                    onClick={handleShowDemo}
                    className="rounded-xl bg-slate-900 px-6 py-3 font-medium text-white transition hover:bg-slate-800"
                  >
                    Show Demo
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* File Upload Section */}
          <div className="rounded-3xl border border-yellow-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">File Upload Section</h2>
            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Product Thumbnail/Image *
                </label>
                <input
                  type="file"
                  name="thumbnail"
                  onChange={handleFileChange}
                  accept="image/*"
                  className="w-full"
                  required
                />
                {files.thumbnail && <p className="mt-2 text-sm text-slate-600">✓ {files.thumbnail.name}</p>}
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Documentation File (PDF)
                </label>
                <input
                  type="file"
                  name="documentation"
                  onChange={handleFileChange}
                  accept=".pdf"
                  className="w-full"
                />
                {files.documentation && <p className="mt-2 text-sm text-slate-600">✓ {files.documentation.name}</p>}
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Source Code ZIP File
                </label>
                <input
                  type="file"
                  name="sourceCode"
                  onChange={handleFileChange}
                  accept=".zip"
                  className="w-full"
                />
                {files.sourceCode && <p className="mt-2 text-sm text-slate-600">✓ {files.sourceCode.name}</p>}
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Screenshots (Multiple Upload)
                </label>
                <input
                  type="file"
                  name="screenshots"
                  onChange={handleFileChange}
                  accept="image/*"
                  multiple
                  className="w-full"
                />
                {files.screenshots.length > 0 && (
                  <p className="mt-2 text-sm text-slate-600">✓ {files.screenshots.length} file(s) selected</p>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <button
              type="submit"
              disabled={loading}
              className="rounded-2xl bg-yellow-500 px-8 py-4 text-lg font-semibold text-slate-900 transition disabled:opacity-50 hover:bg-yellow-400"
            >
              {loading ? "Uploading..." : "Upload Product"}
            </button>
            <Link
              href="/seller"
              className="inline-flex items-center justify-center rounded-2xl border border-slate-300 px-8 py-4 text-lg font-semibold text-slate-900 transition hover:bg-slate-50"
            >
              Back to Dashboard
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
}
