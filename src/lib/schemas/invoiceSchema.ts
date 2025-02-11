import { z } from "zod";

export const invoiceSchema = z.object({
  name: z.string().min(1, "Invoice name is required"),
  number: z.string(),
  dueDate: z.date({
    required_error: "Due date is required",
  }),
  amount: z.coerce.number().positive("Amount must be greater than 0"),
  status: z.enum(["paid", "unpaid", "pending"], {
    required_error: "Status is required",
  }),
});
