import { getAuth } from "firebase-admin/auth";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function getCurrentUser() {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get("session")?.value;
    console.log("Session cookie found:", sessionCookie ? "yes" : "no");

    if (!sessionCookie) return null;

    // Verify session cookie (not ID token)
    const decodedToken = await getAuth().verifySessionCookie(
      sessionCookie,
      true,
    );
    console.log("Session verified, UID:", decodedToken.uid);
    return decodedToken.uid;
  } catch (error) {
    console.log("Error verifying session:", error);
    return null;
  }
}

export async function requireAuth() {
  const uid = await getCurrentUser();
  console.log("requireAuth - uid:", uid);
  if (!uid) redirect("/login");
  return uid;
}
