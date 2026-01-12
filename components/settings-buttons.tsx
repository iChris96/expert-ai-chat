"use client";

import { useState } from "react";
import { Settings } from "lucide-react";
import { SettingsModal } from "@/components/settings-modal";

export function SettingsButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div
        className="flex hover:bg-gray-200 dark:hover:bg-gray-700 hover:cursor-pointer p-8 m-4 rounded-lg text-gray-400"
        onClick={() => setIsOpen(true)}
      >
        <div className="flex gap-2">
          <Settings className="w-6 h-6" />
          <p>Settings</p>
        </div>
      </div>
      <SettingsModal open={isOpen} onOpenChange={setIsOpen} />
    </>
  );
}

export default SettingsButton;
