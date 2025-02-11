"use client";

import { useForm } from "react-hook-form";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { cn } from "@/lib/utils";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { v4 as uuidv4 } from "uuid";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { NumericFormat } from "react-number-format";
import { invoiceSchema } from "@/lib/schemas/invoiceSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarIcon, Check } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { addInvoice } from "@/lib/crud";
import { InvoiceFormType } from "@/lib/types/invoiceType";

interface InvoiceForm extends InvoiceFormType {
  createdAt: Date;
  updatedAt: Date;
}

export default function InvoiceForm() {
  const { toast } = useToast();
  const [date, setDate] = useState<Date>();
  const form = useForm<InvoiceForm>({
    resolver: zodResolver(invoiceSchema),
    defaultValues: {
      name: "",
      number: `INV-${uuidv4().slice(0, 8).toUpperCase()}`,
      dueDate: undefined,
      amount: 0,
      status: undefined,
    },
  });

  const toastSuccess = () => {
    toast({
      title: "Invoice added successfully!",
      description: `You can view and manage your invoice in the 'My Invoices' section.`,
      className: "bg-[#E1F9F0] border-l-4 border-[#34D399] rounded-[4px]",
      action: (
        <div className="bg-[#34D399] text-white p-[4px] rounded-sm">
          <Check className="w-3 h-3" />
        </div>
      ),
    });
  };

  const onSubmit = (data: InvoiceForm) => {
    addInvoice({ ...data, createdAt: new Date(), updatedAt: new Date() });
    toastSuccess();
    form.reset({
      name: "",
      number: `INV-${uuidv4().slice(0, 8).toUpperCase()}`,
      dueDate: undefined,
      amount: 0,
      status: undefined,
    });
  };

  return (
    <div className="bg-white rounded-[2px] shadow-sm dark:bg-gray-800">
      <div className="px-4 py-3 sm:px-5 flex justify-between items-center rounded-t border-b">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
          Invoice Form
        </h3>
      </div>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid gap-4 sm:grid-cols-2 px-4 py-4 sm:px-5"
        >
          <div className="col-span-2 sm:col-span-1">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="block text-sm font-medium text-gray-900 dark:text-white">
                    Name <span className="text-red-600">*</span>
                  </FormLabel>
                  <FormControl>
                    <input
                      type="text"
                      className="border border-gray-300 text-gray-900 text-sm rounded-[4px] block w-full py-2.5 px-3"
                      placeholder="Enter your invoice name"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="col-span-2 sm:col-span-1">
            <FormField
              control={form.control}
              name="number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="block text-sm font-medium text-gray-900 dark:text-white">
                    Number <span className="text-red-600">*</span>
                  </FormLabel>
                  <FormControl>
                    <input
                      type="text"
                      className="border border-gray-300 text-gray-900 text-sm rounded-[4px] block w-full py-2.5 px-3"
                      placeholder="Enter your invoice number"
                      {...field}
                      disabled
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="col-span-2 sm:col-span-1">
            <FormField
              control={form.control}
              name="dueDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="block text-sm font-medium text-gray-900 dark:text-white">
                    Due Date <span className="text-red-600">*</span>
                  </FormLabel>
                  <FormControl>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full justify-start text-left font-normal text-gray-800 border border-gray-300 rounded-[4px] py-5",
                            !date && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {date ? (
                            format(date, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={(selectedDate) => {
                            setDate(selectedDate);
                            field.onChange(selectedDate);
                          }}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="col-span-2 sm:col-span-1">
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="block text-sm font-medium text-gray-900 dark:text-white">
                    Amount <span className="text-red-600">*</span>
                  </FormLabel>
                  <FormControl>
                    <div className="relative mb-6">
                      <div className="absolute bg-gray-100 border border-gray-300 rounded-[4px] p-1 rounded-r-none border-r-0 text-gray-500 inset-y-0 start-0 flex items-center px-4 pointer-events-none">
                        Rp
                      </div>
                      <NumericFormat
                        id={`number`}
                        thousandSeparator="."
                        decimalSeparator=","
                        className="ps-16 p-2.5 flex h-[42px] w-full rounded-[3px] text-gray-800 border border-gray-300 bg-transparent px-3 py-1 text-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-[1px] focus-visible:border-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Enter your invoice amount"
                        value={field.value || ""}
                        onValueChange={(values) => {
                          const { value } = values;

                          field.onChange(value);
                        }}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="col-span-2 sm:col-span-1">
            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="block text-sm font-medium text-gray-900 dark:text-white">
                    Status <span className="text-red-600">*</span>
                  </FormLabel>
                  <FormControl>
                    <Select
                      // value={field.value} // Bind the value to the form field
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger className="w-full rounded-[4px] border border-gray-300 py-5 text-gray-800">
                        <SelectValue placeholder="Choose the status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="paid">Paid</SelectItem>
                          <SelectItem value="unpaid">Unpaid</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="col-span-2 flex items-center sm:justify-end space-x-4 py-2">
            <button
              type="submit"
              className="w-full sm:w-auto text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-[4px] text-sm px-16 py-2.5 text-center"
            >
              + Add Invoice
            </button>
          </div>
        </form>
      </Form>
    </div>
  );
}
