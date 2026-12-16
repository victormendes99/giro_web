import { DEFAULT_TENANT_ID } from "@/features/tenants/types/tenant";
import type { Role } from "@/features/roles/types/role";

export const rolesMock: Role[] = [
  {
    id: "1",
    tenant_id: DEFAULT_TENANT_ID,
    name: "Admin",
    permissions: "users, roles, stores, products, movements",
    status: "active",
  },
  {
    id: "2",
    tenant_id: DEFAULT_TENANT_ID,
    name: "Gerente",
    permissions: "products, movements, stores",
    status: "active",
  },
  {
    id: "3",
    tenant_id: DEFAULT_TENANT_ID,
    name: "Operador",
    permissions: "products, movements",
    status: "active",
  },
  {
    id: "4",
    tenant_id: DEFAULT_TENANT_ID,
    name: "Visualizador",
    permissions: "products",
    status: "inactive",
  },
  {
    id: "5",
    tenant_id: "ten_verde",
    name: "Admin Verde",
    permissions: "users, products, movements",
    status: "active",
  },
];
