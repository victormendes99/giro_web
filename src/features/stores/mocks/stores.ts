import { DEFAULT_TENANT_ID } from "@/features/tenants/types/tenant";
import type { Store } from "@/features/stores/types/store";

export const storesMock: Store[] = [
  {
    id: "1",
    tenant_id: DEFAULT_TENANT_ID,
    name: "Loja Centro",
    city: "São Paulo",
    status: "active",
  },
  {
    id: "2",
    tenant_id: DEFAULT_TENANT_ID,
    name: "Loja Norte",
    city: "Campinas",
    status: "active",
  },
  {
    id: "3",
    tenant_id: DEFAULT_TENANT_ID,
    name: "Loja Sul",
    city: "Curitiba",
    status: "active",
  },
  {
    id: "4",
    tenant_id: DEFAULT_TENANT_ID,
    name: "Loja Leste",
    city: "Santos",
    status: "inactive",
  },
  {
    id: "5",
    tenant_id: "ten_verde",
    name: "Matriz Verde",
    city: "Recife",
    status: "active",
  },
];
