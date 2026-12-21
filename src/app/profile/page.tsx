import { redirect } from "next/navigation";
import { ProfileView } from "@/features/profile";
import { createClient } from "@/lib/supabase/server";

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // The proxy already guards this page; this is a second check.
  if (!user) redirect("/login");

  return <ProfileView email={user.email ?? ""} />;
}
