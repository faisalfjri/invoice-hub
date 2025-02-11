import { Metadata } from "next";
import { Grid } from "@mui/material";
import InvoiceForm from "@/components/invoices/InvoiceForm";

export const metadata: Metadata = {
  title: "InvoiceHub | Add Invoice",
  description: "Add Invoice",
};

export default function AddInvoicePage() {
  return (
    <div className="sm:max-w-[860px] mx-auto">
      <div className="mt-3 space-y-10 py-4">
        <Grid
          item
          xs={12}
          lg={10}
          className="flex justify-between items-center"
        >
          <div className="text-[#1C2434] text-[26px] font-bold">
            Add Invoice
          </div>
        </Grid>
        <Grid item xs={12} lg={10}>
          <InvoiceForm />
        </Grid>
      </div>
    </div>
  );
}
