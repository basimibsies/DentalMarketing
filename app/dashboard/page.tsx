import type { Metadata } from "next";
import { Dashboard } from "@/components/Dashboard";

export const metadata: Metadata = {
  title: "Dentable · Today",
  description: "Upload an EOB and see every line posted, checked, and tied out.",
  robots: { index: false },
};

export default function DashboardPage() {
  return <Dashboard />;
}
