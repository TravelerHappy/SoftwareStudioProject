import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Target of the link in the confirmation email.
 * Supports both the recommended token_hash template and the default ?code= link.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const code = searchParams.get("code");
  const nextParam = searchParams.get("next") ?? "/profile";
  // Only allow redirects inside this site.
  const next = nextParam.startsWith("/") && !nextParam.startsWith("//") ? nextParam : "/profile";

  const supabase = await createClient();

  if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
    if (!error) return NextResponse.redirect(new URL(next, origin));
  } else if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, origin));
    // Link opened in another browser than the one that requested it.
    if (type === "recovery") {
      return NextResponse.redirect(new URL("/forgot-password?expired=1", origin));
    }
    // Signup: the email is confirmed, but there is no session in this browser.
    return NextResponse.redirect(new URL("/login?confirmed=1", origin));
  }

  return NextResponse.redirect(new URL("/auth/error", origin));
}
