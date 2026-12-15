import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { AdminDashboard } from "@/components/sections/AdminDashboard";

export const metadata: Metadata = {
  title: `Enquiries Admin | ${SITE_CONFIG.brandShown}`,
  description: "Staff access to view submitted enquiries.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return (
    <section className="k-page-top k-section k-bg-base">
      <div className="k-container">
        <AdminDashboard />
      </div>
    </section>
  );
}
