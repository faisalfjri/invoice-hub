/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { deleteInvoice, getInvoices } from "@/lib/crud";
import { Invoice } from "@/lib/db";
import dayjs from "dayjs";
import {
  Grid,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Chip,
} from "@mui/material";
import { IconMenu2 } from "@tabler/icons-react";
import { Search, Trash } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatRupiah } from "@/utils/format-rupiah";
import { toast } from "@/hooks/use-toast";

const InvoiceList = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Ambil nilai awal dari URL query params
  const initialSearch = searchParams.get("search") || "";
  const initialStatus = searchParams.get("status") || "all";

  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [search, setSearch] = useState(initialSearch);
  const [statusFilter, setStatusFilter] = useState(initialStatus);

  useEffect(() => {
    loadInvoices();
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (statusFilter && statusFilter !== "all")
      params.set("status", statusFilter);

    router.push(`?${params.toString()}`, { scroll: false });
  }, [search, statusFilter]);

  const getStatusStyle = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return {
          statusBg: "warning.light",
          statusColor: "warning.contrastText",
        };
      case "unpaid":
        return { statusBg: "error.light", statusColor: "error.contrastText" };
      case "paid":
        return {
          statusBg: "success.light",
          statusColor: "success.contrastText",
        };
      default:
        return { statusBg: "gray.light", statusColor: "gray.contrastText" };
    }
  };

  const filterInvoices = invoices
    .filter((invoice) =>
      invoice.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((invoice) =>
      statusFilter && statusFilter !== "all"
        ? invoice.status.toLowerCase() === statusFilter.toLowerCase()
        : true
    )
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .map((invoice) => ({
      ...invoice,
      ...getStatusStyle(invoice.status),
    }));

  const loadInvoices = async () => {
    const data = await getInvoices();
    setInvoices(data);
  };

  const handleDelete = async (id: string) => {
    await deleteInvoice(id);
    toast({
      title: "Invoice deleted successfully!",
      description: "The invoice has been removed from your list.",
      className: "bg-[#E1F9F0] border-l-4 border-[#34D399] rounded-[4px]",
      action: (
        <div className="bg-[#34D399] text-white p-[4px] rounded-sm">
          <Trash className="w-3 h-3" />
        </div>
      ),
    });
    loadInvoices();
  };

  return (
    <div className="space-y-8 py-4">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-6">
        <div className="text-[#1C2434] text-[26px] font-bold">My Invoices</div>
        <div className="flex gap-4 items-center">
          <div className="relative">
            <Input
              id="search"
              className="peer ps-9 py-5 bg-white rounded-lg"
              placeholder="Search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-muted-foreground/80 peer-disabled:opacity-50">
              <Search size={16} strokeWidth={2} aria-hidden="true" />
            </div>
          </div>
          <div className="w-[200px]">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full bg-white rounded-lg py-5 text-gray-800">
                <SelectValue placeholder="All status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All status</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="unpaid">Unpaid</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      <Grid item xs={12} lg={10}>
        <div className="bg-white rounded-[2px] shadow-sm p-4">
          <Box sx={{ overflow: "auto", width: { xs: "280px", sm: "auto" } }}>
            <Table aria-label="simple table" sx={{ whiteSpace: "nowrap" }}>
              <TableHead>
                <TableRow className="bg-[#F7F9FC]">
                  <TableCell>
                    <Typography
                      variant="subtitle2"
                      color="#1C2434"
                      fontWeight={600}
                    >
                      Invoice
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography
                      variant="subtitle2"
                      color="#1C2434"
                      fontWeight={600}
                    >
                      Due Date
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography
                      variant="subtitle2"
                      color="#1C2434"
                      fontWeight={600}
                    >
                      Status
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography
                      variant="subtitle2"
                      color="#1C2434"
                      fontWeight={600}
                    >
                      Amount
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Typography
                      variant="subtitle2"
                      color="#1C2434"
                      fontWeight={600}
                    >
                      Action
                    </Typography>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filterInvoices.length > 0 ? (
                  filterInvoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell>
                        <Typography
                          variant="subtitle2"
                          fontWeight={600}
                          color="#1C2434"
                        >
                          {invoice.name}
                        </Typography>
                        <Typography
                          color="textSecondary"
                          sx={{ fontSize: "13px" }}
                        >
                          {invoice.number}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography
                          color="#1C2434"
                          variant="subtitle2"
                          fontWeight={400}
                        >
                          {dayjs(invoice.dueDate).format("MMM DD, YYYY")}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          sx={{
                            px: "4px",
                            backgroundColor: invoice.statusBg,
                            color: invoice.statusColor,
                          }}
                          size="small"
                          label={invoice.status}
                        />
                      </TableCell>
                      <TableCell align="left">
                        <Typography color="#1C2434">
                          {formatRupiah(invoice.amount)}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <DropdownMenu>
                          <DropdownMenuTrigger>
                            <IconMenu2 />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuItem
                              onClick={() => handleDelete(invoice.id)}
                            >
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} align="center">
                      <Typography color="textSecondary" sx={{ py: 2 }}>
                        Invoice not found
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Box>
        </div>
      </Grid>
    </div>
  );
};

export default InvoiceList;
