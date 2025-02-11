import Dexie from "dexie";

export interface Invoice {
  id: string; // Use string for UUID
  name: string;
  number: string;
  dueDate: Date;
  amount: number;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

class InvoiceHubDB extends Dexie {
  invoices: Dexie.Table<Invoice, string>; // Use string for UUID

  constructor() {
    super("InvoiceHub");
    this.version(1).stores({
      invoices:
        "id, name, number, dueDate, amount, status,createdAt, updatedAt",
    });
    this.invoices = this.table("invoices");
  }
}

export const db = new InvoiceHubDB();
