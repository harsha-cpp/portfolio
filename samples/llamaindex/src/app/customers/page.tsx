import type { Metadata } from "next";
import { CustomersIndex } from "@/components/sections/customers/CustomersIndex";
import { PreFooter } from "@/components/sections";

export const metadata: Metadata = {
  title: "Customers",
  description: "Discover how leading teams use the platform to unlock the potential of their data and build groundbreaking AI solutions.",
};

export default function CustomersPage() {
  return (
    <main className="Page">
      <CustomersIndex />
      <PreFooter
        title="Start building your first document agent today"
        buttons={[
          { label: "Sign up for free", href: "https://harsha16x.dev/#interfaces", variant: "secondary" },
          { label: "Book a demo", href: "/contact", variant: "primary" },
        ]}
      />
    </main>
  );
}
