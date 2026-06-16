"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { VisuallyHidden } from "@/components/ui/visually-hidden";

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (query.trim()) {
        router.push(`/search?q=${encodeURIComponent(query.trim())}`);
        onOpenChange(false);
        setQuery("");
      }
    },
    [query, router, onOpenChange]
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="top-[20%] translate-y-0 sm:max-w-lg">
        <VisuallyHidden>
          <DialogTitle>Search products</DialogTitle>
        </VisuallyHidden>
        <form onSubmit={handleSubmit} className="flex items-center gap-3">
          <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="border-0 bg-transparent text-base shadow-none placeholder:text-muted-foreground focus-visible:ring-0"
            autoFocus
          />
        </form>
        <p className="text-xs text-muted-foreground">
          Press Enter to search
        </p>
      </DialogContent>
    </Dialog>
  );
}
