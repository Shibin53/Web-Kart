import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const sellerName = formData.get("sellerName") as string;
    const sellerEmail = formData.get("sellerEmail") as string;
    const githubLink = formData.get("githubLink") as string;
    const productName = formData.get("productName") as string;
    const domain = formData.get("domain") as string;
    const price = formData.get("price") as string;
    const description = formData.get("description") as string;
    const demoUrl = formData.get("demoUrl") as string;

    // Validate required fields
    if (!sellerName || !sellerEmail || !productName || !price || !demoUrl) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Forward to backend API
    const backendFormData = new FormData();
    backendFormData.append("sellerName", sellerName);
    backendFormData.append("sellerEmail", sellerEmail);
    backendFormData.append("githubLink", githubLink);
    backendFormData.append("productName", productName);
    backendFormData.append("domain", domain);
    backendFormData.append("price", price);
    backendFormData.append("description", description);
    backendFormData.append("demoUrl", demoUrl);

    // TODO: Handle file uploads properly
    // For now, send the request without files
    const response = await fetch(`${API_URL}/api/products/upload`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sellerName,
        sellerEmail,
        githubLink,
        productName,
        domain,
        price,
        description,
        demoUrl,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { message: data.message || "Upload failed" },
        { status: response.status }
      );
    }

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { message: "Failed to upload product" },
      { status: 500 }
    );
  }
}
