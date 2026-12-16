import type { TenantScoped } from "@/features/tenants/types/tenant";

export type MovementType = "in" | "out";

export type Movement = TenantScoped & {
  id: string;
  date: string;
  product: string;
  brand: string;
  lotCode: string;
  type: MovementType;
  quantity: number;
  store: string;
  user: string;
};
