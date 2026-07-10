import { NextResponse, type NextRequest } from "next/server";

const BACKEND_API_URL =
  process.env.BACKEND_API_URL ??
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8080";

function buildBackendUrl(path: string) {
  return `${BACKEND_API_URL.replace(/\/$/, "")}${path}`;
}

export async function POST(request: NextRequest) {
  const body = await request.text();

  try {
    const response = await fetch(buildBackendUrl("/api/auth/login"), {
      method: "POST",
      cache: "no-store",
      headers: {
        "Content-Type": request.headers.get("content-type") ?? "application/json",
      },
      body,
    });

    const payload = await response.text();

    return new NextResponse(payload, {
      status: response.status,
      headers: {
        "Content-Type":
          response.headers.get("content-type") ?? "application/json",
      },
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message:
          "Không kết nối được tới backend. Hãy kiểm tra Spring Boot đang chạy ở port 8080.",
      },
      { status: 503 },
    );
  }
}
