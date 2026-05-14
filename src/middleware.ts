import { NextRequest, NextResponse } from "next/server";

// Custom simple decrypt function that mirrors src/lib/auth.ts to keep middleware lean and edge-native.
async function decrypt(token: string): Promise<any> {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    
    const [header, payload, signature] = parts;
    
    // Basic base64url decode
    const base64UrlToBase64 = (str: string) => str.replace(/-/g, "+").replace(/_/g, "/").padEnd(str.length + ((4 - (str.length % 4)) % 4), "=");
    
    const payloadJson = atob(base64UrlToBase64(payload));
    const decodedPayload = JSON.parse(payloadJson);
    
    const now = Math.floor(Date.now() / 1000);
    if (decodedPayload.exp && decodedPayload.exp < now) {
      return null; // Expired
    }
    
    return decodedPayload;
  } catch {
    return null;
  }
}

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  
  // Public paths
  if (path === "/" || path.startsWith("/auth") || path.startsWith("/opd") || path.startsWith("/api/auth")) {
    return NextResponse.next();
  }

  const session = request.cookies.get("session")?.value;
  if (!session) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  const user = await decrypt(session);
  if (!user) {
    // Remove cookie if invalid
    const response = NextResponse.redirect(new URL("/auth/login", request.url));
    response.cookies.delete("session");
    return response;
  }

  // Route Protection Map
  const roleRequirements: { [key: string]: string } = {
    "/admin": "SUPER_ADMIN",
    "/doctor": "DOCTOR",
    "/patient": "PATIENT",
    "/pharmacy": "PHARMACIST",
    "/lab": "LAB_TECH",
    "/emergency": "EMERGENCY_OPERATOR",
    "/billing": "BILLING"
  };

  // Check path against required roles
  for (const [route, role] of Object.entries(roleRequirements)) {
    if (path.startsWith(route)) {
      if (user.role !== role && user.role !== "SUPER_ADMIN") {
        // Render a forbidden redirect
        return NextResponse.redirect(new URL("/auth/login?error=unauthorized", request.url));
      }
    }
  }

  return NextResponse.next();
}

// Protect specific dynamic path segments
export const config = {
  matcher: [
    "/admin/:path*",
    "/doctor/:path*",
    "/patient/:path*",
    "/pharmacy/:path*",
    "/lab/:path*",
    "/emergency/:path*",
    "/billing/:path*"
  ],
};
