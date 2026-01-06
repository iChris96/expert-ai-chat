"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { experts } from "@/lib/experts"
import { ModeToggle } from "@/components/mode-toggle"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

export function ExpertSidebar() {
  const pathname = usePathname()
  const activeExpertId = pathname?.split("/")[2] || null

  return (
    <aside className="hidden md:flex md:w-[280px] md:flex-col md:border-r md:bg-background">
      <div className="flex h-full flex-col">
        {/* Header with ModeToggle */}
        <div className="flex h-16 items-center justify-between border-b px-4">
          <h2 className="text-lg font-semibold">Expertos</h2>
          <ModeToggle />
        </div>

        {/* Scrollable list of experts */}
        <ScrollArea className="flex-1">
          <div className="p-2">
            {experts.map((expert) => {
              const isActive = activeExpertId === expert.id
              return (
                <Link
                  key={expert.id}
                  href={`/chat/${expert.id}`}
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
              )
            })}
          </div>
        </ScrollArea>
      </div>
    </aside>
  )
}

