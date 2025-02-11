import InvoiceList from "@/components/invoices/InvoiceList";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "InvoiceHub | My Invoices",
  description: "My Invoices",
};

const Dashboard = () => {
  return (
    <div className="sm:max-w-[860px] mx-auto">
      <InvoiceList />
    </div>
  );
};

export default Dashboard;
