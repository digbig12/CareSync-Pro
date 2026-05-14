import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const JWT_SECRET = process.env.JWT_SECRET || "caresync-pro-enterprise-ultra-secure-key-2026";

export interface AuthUser {
  id: string;
  email: string;
  role: string;
  name: string;
}

/**
 * Helper to convert base64 url to base64 string
 */
function base64UrlToBase64(base64Url: string) {
  return base64Url.replace(/-/g, "+").replace(/_/g, "/").padEnd(base64Url.length + ((4 - (base64Url.length % 4)) % 4), "=");
}

/**
 * Helper to convert string to base64 url
 */
function toBase64Url(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const base64 = btoa(binary);
  return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}

/**
 * Native implementation of HMAC SHA256 signing using Web Crypto API
 */
export async function encrypt(payload: AuthUser): Promise<string> {
  const header = { alg: "HS256", typ: "JWT" };
  const encodedHeader = toBase64Url(new TextEncoder().encode(JSON.stringify(header)));
  
  // Add expiration time of 24 hours
  const payloadWithExp = { ...payload, exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60) };
  const encodedPayload = toBase64Url(new TextEncoder().encode(JSON.stringify(payloadWithExp)));
  
  const tokenData = `${encodedHeader}.${encodedPayload}`;
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(JWT_SECRET),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(tokenData));
  const encodedSignature = toBase64Url(signature);
  
  return `${tokenData}.${encodedSignature}`;
}

/**
 * Native Web Crypto verification of JWT
 */
export async function decrypt(token: string): Promise<AuthUser | null> {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    
    const [header, payload, signature] = parts;
    const tokenData = `${header}.${payload}`;
    
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(JWT_SECRET),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );
    
    // Rebuild the signature array
    const sigBinaryStr = atob(base64UrlToBase64(signature));
    const sigBytes = new Uint8Array(sigBinaryStr.length);
    for (let i = 0; i < sigBinaryStr.length; i++) {
      sigBytes[i] = sigBinaryStr.charCodeAt(i);
    }
    
    const isValid = await crypto.subtle.verify(
      "HMAC",
      key,
      sigBytes,
      encoder.encode(tokenData)
    );
    
    if (!isValid) return null;
    
    // Extract payload and check expiry
    const payloadJson = atob(base64UrlToBase64(payload));
    const decodedPayload = JSON.parse(payloadJson);
    
    const now = Math.floor(Date.now() / 1000);
    if (decodedPayload.exp && decodedPayload.exp < now) {
      return null; // Token expired
    }
    
    return decodedPayload as AuthUser;
  } catch (error) {
    return null;
  }
}

/**
 * Native secure password hashing utilizing PBKDF2 in Web Crypto API
 */
export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const passBuffer = encoder.encode(password);
  
  // Generate a fixed salt for this simulation, or unique salts in production
  const salt = encoder.encode("caresync_salt_2026");
  
  const baseKey = await crypto.subtle.importKey(
    "raw", 
    passBuffer, 
    "PBKDF2", 
    false, 
    ["deriveBits"]
  );
  
  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: salt,
      iterations: 10000,
      hash: "SHA-256"
    },
    baseKey,
    256
  );
  
  return toBase64Url(derivedBits);
}

/**
 * Gets current session
 */
export async function getSession(): Promise<AuthUser | null> {
  const session = cookies().get("session")?.value;
  if (!session) return null;
  return await decrypt(session);
}

/**
 * Refresh session and token expiration
 */
export async function updateSession(request: NextRequest) {
  const session = request.cookies.get("session")?.value;
  if (!session) return;
  
  const parsed = await decrypt(session);
  if (!parsed) return;
  
  const res = NextResponse.next();
  res.cookies.set({
    name: "session",
    value: await encrypt(parsed),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 24 * 60 * 60 // 24h
  });
  return res;
}
