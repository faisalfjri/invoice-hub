import { db, Invoice } from "./db";
import { v4 as uuidv4 } from "uuid";

export const getInvoices = async (): Promise<Invoice[]> => {
  return await db.invoices.toArray();
};

export const addInvoice = async (
  invoice: Omit<Invoice, "id">
): Promise<string> => {
  const id = uuidv4(); // Generate a UUID
  await db.invoices.add({
    ...invoice,
    id,
  });
  return id;
};

export const deleteInvoice = async (id: string): Promise<void> => {
  await db.invoices.delete(id);
};
