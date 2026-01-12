"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { experts } from "@/lib/experts";
import { ModeToggle } from "@/components/mode-toggle";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import SettingsButton from "./settings-buttons";

function SidebarContent({ onLinkClick }: { onLinkClick?: () => void }) {
  const pathname = usePathname();
  const activeExpertId = pathname?.split("/")[2] || null;

  return (
    <div className="flex h-full flex-col">
      {/* Header with ModeToggle */}
      <div className="flex h-16 items-center justify-between border-b px-4">
        <h2 className="text-lg font-semibold">Experts</h2>
        <ModeToggle />
      </div>

      {/* Scrollable list of experts */}
      <ScrollArea className="flex-1">
        <div className="p-2">
          {experts.map((expert) => {
            const isActive = activeExpertId === expert.id;
            return (
              <Link
                key={expert.id}
                href={`/chat/${expert.id}`}
                onClick={onLinkClick}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-accent",
                  isActive && "bg-muted"
                )}
              >
                <span className="text-2xl">{expert.avatar}</span>
                <div className="flex flex-col">
                  <span className="font-medium">{expert.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {expert.role}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </ScrollArea>

      {/* Settings Button */}
      <SettingsButton />
    </div>
  );
}

export function ExpertSidebar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="fixed left-4 top-4 z-40 md:hidden">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setMobileMenuOpen(true)}
          className="bg-background"
        >
          <Menu className="h-5 w-5" />
          <span className="sr-only">Open menu</span>
        </Button>
      </div>

      {/* Mobile Sheet */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left" className="w-[280px] p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Experts</SheetTitle>
          </SheetHeader>
          <SidebarContent onLinkClick={() => setMobileMenuOpen(false)} />
        </SheetContent>
      </Sheet>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-[280px] md:flex-col md:border-r md:bg-background">
        <SidebarContent />
      </aside>
    </>
  );
}
