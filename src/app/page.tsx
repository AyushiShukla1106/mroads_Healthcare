import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export default async function HomePage() {
  const cookieStore = await cookies();
  const auth = cookieStore.get("auth_token");
  if (auth?.value === "authenticated") {
    redirect("/dashboard");
  } else {
    redirect("/login");
  }
}
