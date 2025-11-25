"use client";

import { CheckSquare, ListTodo } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { usePathname } from "next/navigation";

const DashboardHeader = () => {

    const pathname = usePathname();

  return (
    <header className="border-b border-border bg-card shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ListTodo className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-bold text-card-foreground">
              Task Manager
            </h1>
          </div>
          <nav className="flex gap-2">
            <Link href="/">
              <Button
                variant={pathname === "/" ? "default" : "ghost"}
                className="gap-2"
              >
                <ListTodo className="h-4 w-4" />
                All Tasks
              </Button>
            </Link>
            <Link href="/completed">
              <Button
                variant={
                  pathname === "/completed" ? "default" : "ghost"
                }
                className="gap-2"
              >
                <CheckSquare className="h-4 w-4" />
                Completed
              </Button>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
