import { NextResponse } from "next/server";

const trimBase = (url: string) => url.replace(/\/+$/, "");

function resolveCandidateApiOrigins(): string[] {
  const explicit =
    process.env.SMARTGALI_API_URL || process.env.NEXT_PUBLIC_SMARTGALI_API_URL;
  if (explicit && explicit.trim()) {
    return [trimBase(explicit.trim())];
  }

  if (process.env.NODE_ENV !== "production") {
    return ["http://127.0.0.1:5000", "https://api.smartgali.com"];
  }

  return ["https://api.smartgali.com"];
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const origins = resolveCandidateApiOrigins();
  let lastErrorMessage = "Unable to connect to SmartGali backend server.";

  for (const origin of origins) {
    const endpoint = `${origin}/api/v1/website-leads`;
    try {
      const upstream = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          fullName: body.fullName,
          phone: body.phone,
          email: body.email,
          city: body.city,
          organization: body.organization || "Individual",
          role: body.role || "RWA",
          requirement: body.requirement,
          message: body.message,
          locale: body.locale || "en",
          source: "website_demo_form",
        }),
        cache: "no-store",
      });

      const data = await upstream.json().catch(() => null);

      // In local development, if local port 5000 returns 404 or isn't updated yet, try next candidate only on network error
      if (upstream.ok) {
        return NextResponse.json(
          data ?? { success: true, message: "Demo request saved successfully." },
          { status: upstream.status }
        );
      }

      if (upstream.status >= 400 && upstream.status < 500 && upstream.status !== 404) {
        return NextResponse.json(
          data ?? { success: false, message: "Please check your form details." },
          { status: upstream.status }
        );
      }

      lastErrorMessage =
        (data && typeof data.message === "string" && data.message) ||
        `Backend responded with status ${upstream.status}`;
    } catch (error) {
      lastErrorMessage =
        error instanceof Error ? error.message : "Network error reaching SmartGali API.";
    }
  }

  return NextResponse.json(
    {
      success: false,
      message:
        lastErrorMessage ||
        "SmartGali lead server is currently unavailable. Please try again shortly.",
    },
    { status: 502 }
  );
}
