"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  Building2,
  BarChart3,
  Wallet,
  FileText,
  Settings,
  HelpCircle,
  LogOut,
  Bell,
  Plus,
  MoreHorizontal,
  Filter,
} from "lucide-react";


export default function FinancialPage() {
  return (
    <div className="min-h-screen bg-muted/40 flex">
      <Sidebar />
      <main className="flex-1 p-6">
        <Topbar />
        <FinancialTabs />
        <TransactionsTable />
      </main>
    </div>
  );
}



function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r flex flex-col justify-between p-4">
      <div className="space-y-6">
        <div className="flex items-center gap-2 font-semibold text-lg">
          <div className="h-8 w-8 rounded bg-emerald-600 text-white flex items-center justify-center">
            R
          </div>
          Gapzapp
        </div>

        <nav className="space-y-2">
          <SidebarItem icon={LayoutDashboard} label="Dashboard" />
          <SidebarItem icon={Building2} label="Properties" />
          <SidebarItem icon={BarChart3} label="Analytics" />
          <SidebarItem icon={Wallet} label="Financial" active />
          <SidebarItem icon={FileText} label="Documents" />
        </nav>

        <div className="pt-6 border-t space-y-2">
          <SidebarItem icon={Settings} label="Settings" />
          <SidebarItem icon={HelpCircle} label="Help" />
          <SidebarItem icon={LogOut} label="Logout" />
        </div>
      </div>

      <Card className="bg-emerald-50 border-emerald-100">
        <CardContent className="p-4 space-y-3">
          <p className="font-medium">Upgrade to Pro</p>
          <p className="text-sm text-muted-foreground">
            Unlock advanced analytics and manage unlimited properties
          </p>
          <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
            Upgrade Now
          </Button>
          <Button variant="outline" className="w-full">
            Learn More
          </Button>
        </CardContent>
      </Card>
    </aside>
  );
}

function SidebarItem({ icon: Icon, label = "", active = false }) {
  return (
    <div
      className={`flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer transition ${active
        ? "bg-emerald-100 text-emerald-700"
        : "text-muted-foreground hover:bg-muted"
        }`}
    >
      <Icon className="h-4 w-4" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Topbar                                   */
/* -------------------------------------------------------------------------- */

function Topbar() {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">Financial</h1>
        <p className="text-sm text-muted-foreground">
          Manage finances, transactions, and invoices
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative">
          <Input
            placeholder="Search by property, location, or client"
            className="w-[280px] pl-9"
          />
          <Filter className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
        </div>

        <Button className="bg-emerald-600 hover:bg-emerald-700 gap-2">
          <Plus className="h-4 w-4" />
          Add Transactions
        </Button>

        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-medium">
                Be
              </div>
              <span className="text-sm font-medium">Be Confidency</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Financial Tabs                               */
/* -------------------------------------------------------------------------- */

function FinancialTabs() {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm">
          Overview
        </Button>
        <Button
          size="sm"
          className="bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          Transactions
        </Button>
        <Button variant="outline" size="sm">
          Invoices
        </Button>
      </div>

      <Button variant="outline" size="sm">
        Export
      </Button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                             Transactions Table                              */
/* -------------------------------------------------------------------------- */

const transactions = [
  {
    date: "2026-01-16",
    description: "Property Sale Commission",
    property: "Modern Apartment Complex",
    category: "Commission",
    status: "Completed",
    amount: "+$37,500",
  },
  {
    date: "2026-01-15",
    description: "Marketing Expenses",
    property: "Lakeside Villa",
    category: "Marketing",
    status: "Pending",
    amount: "-$2,800",
  },
  {
    date: "2026-01-14",
    description: "Property Sale Commission",
    property: "Urban Penthouse",
    category: "Commission",
    status: "Completed",
    amount: "+$105,000",
  },
  {
    date: "2026-01-14",
    description: "Office Rent",
    property: "-",
    category: "Rental",
    status: "Completed",
    amount: "-$4,500",
  },
  {
    date: "2026-01-12",
    description: "Property Inspection Fee",
    property: "Smart City Studio",
    category: "Commission",
    status: "Pending",
    amount: "-$450",
  },
  {
    date: "2026-01-11",
    description: "Rental Income",
    property: "Mountain Cabin Retreat",
    category: "Rental",
    status: "Completed",
    amount: "+$3,200",
  },
  {
    date: "2026-01-10",
    description: "Legal Services",
    property: "Luxury Beach House",
    category: "Marketing",
    status: "Completed",
    amount: "-$1,850",
  },
  {
    date: "2026-01-09",
    description: "Property Sale Commission",
    property: "Suburban Family Home",
    category: "Commission",
    status: "Completed",
    amount: "+$20,250",
  },
  {
    date: "2026-01-08",
    description: "Property Photography",
    property: "Downtown Office Building",
    category: "Marketing",
    status: "Completed",
    amount: "-$950",
  },
  {
    date: "2026-01-07",
    description: "Maintenance & Repairs",
    property: "Modern Apartment Complex",
    category: "Marketing",
    status: "Pending",
    amount: "-$3,200",
  },
];

function TransactionsTable() {
  return (
    <Card>
      <CardContent className="p-0">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="font-semibold">Transactions</h2>
          <div className="flex items-center gap-2">
            <CategoryFilter label="All Categories" active />
            <CategoryFilter label="Commission" />
            <CategoryFilter label="Rental" />
            <CategoryFilter label="Marketing" />
            <Button variant="outline" size="sm" className="gap-2">
              <Filter className="h-4 w-4" />
              More Filters
            </Button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Date</th>
                <th className="px-4 py-3 text-left font-medium">Description</th>
                <th className="px-4 py-3 text-left font-medium">Property</th>
                <th className="px-4 py-3 text-left font-medium">Category</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium">Amount</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx, i) => (
                <tr
                  key={i}
                  className="border-b last:border-b-0 hover:bg-muted/30 transition"
                >
                  <td className="px-4 py-3 text-muted-foreground">{tx.date}</td>
                  <td className="px-4 py-3 font-medium">{tx.description}</td>
                  <td className="px-4 py-3 text-muted-foreground">{tx.property}</td>
                  <td className="px-4 py-3">
                    <Badge variant="outline">{tx.category}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={tx.status} />
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-medium ${tx.amount.startsWith("+")
                      ? "text-emerald-600"
                      : "text-red-500"
                      }`}
                  >
                    {tx.amount}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-4 border-t text-sm">
          <p className="text-muted-foreground">Showing 1–10 of 40 transactions</p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon">{"<"}</Button>
            <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">1</Button>
            <Button variant="outline" size="sm">2</Button>
            <Button variant="outline" size="sm">3</Button>
            <Button variant="outline" size="sm">…</Button>
            <Button variant="outline" size="sm">8</Button>
            <Button variant="outline" size="icon">{">"}</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (status === "Completed") {
    return (
      <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
        Completed
      </Badge>
    );
  }

  return (
    <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">
      Pending
    </Badge>
  );
}

function CategoryFilter({ label = "", active = false }) {
  return (
    <Button
      variant={active ? "default" : "outline"}
      size="sm"
      className={active ? "bg-emerald-600 hover:bg-emerald-700" : ""}
    >
      {label}
    </Button>
  );
}
