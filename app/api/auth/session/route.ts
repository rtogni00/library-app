import { getAuth } from "firebase-admin/auth";
import { NextRequest, NextResponse } from "next/server";
import { initializeApp, cert, getApps } from "firebase-admin/app";

// Initialize Firebase Admin if not already
if (!getApps().length) {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON!);
  initializeApp({
    credential: cert(serviceAccount),
  });
}

export async function POST(req: NextRequest) {
  console.log("Session API route called");
  const { idToken } = await req.json();
  console.log("Token received:", !!idToken);

  const expiresIn = 60 * 60 * 24 * 5 * 1000; // 5 days (in milliseconds)
  const sessionCookie = await getAuth().createSessionCookie(idToken, {
    expiresIn,
  });
  console.log("Session cookie created");

  const response = NextResponse.json({ success: true });
  response.cookies.set("session", sessionCookie, {
    maxAge: expiresIn / 1000, // maxAge expects seconds, but Firebase's createSessionCookie returns milliseconds, so we need to convert it
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  });
  console.log("Cookie set, returning response");

  return response;
}
