"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useUserContextStore,
  type UserContextFormData,
} from "@/lib/store/user-context-store";
import { AVAILABLE_MODELS, DEFAULT_MODEL } from "@/lib/models";

interface SettingsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SettingsModal({ open, onOpenChange }: SettingsModalProps) {
  const { setUserContext, getUserContext, setSelectedModel, getSelectedModel } =
    useUserContextStore();
  const [isMounted, setIsMounted] = useState(false);
  const [formData, setFormData] = useState<UserContextFormData>({
    NAME: "",
    LOCATION: "",
    USER_CONTEXT: "",
  });
  const [selectedModel, setSelectedModelLocal] =
    useState<string>(DEFAULT_MODEL);

  // Load current values from store when modal opens
  useEffect(() => {
    if (open && isMounted) {
      const currentContext = getUserContext();
      setFormData({
        NAME: currentContext.NAME || "",
        LOCATION: currentContext.LOCATION || "",
        USER_CONTEXT: currentContext.USER_CONTEXT || "",
      });
      setSelectedModelLocal(getSelectedModel());
    }
  }, [open, isMounted, getUserContext, getSelectedModel]);

  // Handle hydration
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Only save non-empty values
    const contextToSave: Partial<UserContextFormData> = {};
    if (formData.NAME?.trim()) {
      contextToSave.NAME = formData.NAME.trim();
    }
    if (formData.LOCATION?.trim()) {
      contextToSave.LOCATION = formData.LOCATION.trim();
    }
    if (formData.USER_CONTEXT?.trim()) {
      contextToSave.USER_CONTEXT = formData.USER_CONTEXT.trim();
    }

    setUserContext(contextToSave);
    setSelectedModel(selectedModel);
    onOpenChange(false);
  };

  const handleClose = () => {
    onOpenChange(false);
  };

  const handleChange =
    (field: keyof UserContextFormData) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({
        ...prev,
        [field]: e.target.value,
      }));
    };

  if (!isMounted) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>User Settings</DialogTitle>
          <DialogDescription>
            Set your personal information to personalize your experience with
            the experts. All fields are optional.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                placeholder="Your name"
                value={formData.NAME || ""}
                onChange={handleChange("NAME")}
                autoComplete="name"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                placeholder="Your location"
                value={formData.LOCATION || ""}
                onChange={handleChange("LOCATION")}
                autoComplete="country-name"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="background">Background</Label>
              <Input
                id="background"
                placeholder="Your background or context"
                value={formData.USER_CONTEXT || ""}
                onChange={handleChange("USER_CONTEXT")}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="model">AI Model</Label>
              <select
                id="model"
                value={selectedModel}
                onChange={(e) => setSelectedModelLocal(e.target.value)}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              >
                {Object.entries(AVAILABLE_MODELS).map(([key, config]) => (
                  <option key={key} value={key}>
                    {config.displayName}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
