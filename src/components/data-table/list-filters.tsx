"use client";

import { Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type FilterOption = {
  value: string;
  label: string;
};

export type ListFilterField = {
  id: string;
  type: "search" | "select";
  placeholder?: string;
  options?: FilterOption[];
  value: string;
  onChange: (value: string) => void;
};

type ListFiltersProps = {
  fields: ListFilterField[];
  onClear: () => void;
};

export function ListFilters({ fields, onClear }: ListFiltersProps) {
  const t = useTranslations("common");
  const hasActive = fields.some((field) => field.value !== "" && field.value !== "all");

  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      {fields.map((field) => {
        if (field.type === "search") {
          return (
            <div key={field.id} className="relative w-full sm:max-w-xs">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={field.value}
                onChange={(event) => field.onChange(event.target.value)}
                placeholder={field.placeholder ?? t("search")}
                className="pl-8"
              />
            </div>
          );
        }

        return (
          <Select
            key={field.id}
            value={field.value || "all"}
            onValueChange={(value) =>
              field.onChange(value === null || value === "all" ? "all" : value)
            }
          >
            <SelectTrigger className="w-full sm:w-44">
              <SelectValue placeholder={field.placeholder} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("all")}</SelectItem>
              {field.options?.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      })}

      {hasActive ? (
        <Button variant="ghost" size="sm" onClick={onClear}>
          <X className="size-3.5" />
          {t("clearFilters")}
        </Button>
      ) : null}
    </div>
  );
}
