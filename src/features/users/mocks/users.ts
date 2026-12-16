import { DEFAULT_TENANT_ID } from "@/features/tenants/types/tenant";
import type { User } from "@/features/users/types/user";

export const usersMock: User[] = [
  {
    id: "1",
    tenant_id: DEFAULT_TENANT_ID,
    name: "Ana Silva",
    email: "ana@giro.app",
    role: "Admin",
    store: "Centro",
    status: "active",
  },
  {
    id: "2",
    tenant_id: DEFAULT_TENANT_ID,
    name: "Bruno Costa",
    email: "bruno@giro.app",
    role: "Operador",
    store: "Norte",
    status: "active",
  },
  {
    id: "3",
    tenant_id: DEFAULT_TENANT_ID,
    name: "Carla Mendes",
    email: "carla@giro.app",
    role: "Gerente",
    store: "Sul",
    status: "inactive",
  },
  {
    id: "4",
    tenant_id: DEFAULT_TENANT_ID,
    name: "Diego Alves",
    email: "diego@giro.app",
    role: "Operador",
    store: "Centro",
    status: "active",
  },
  {
    id: "5",
    tenant_id: "ten_verde",
    name: "Elena Verde",
    email: "elena@verde.app",
    role: "Admin",
    store: "Matriz",
    status: "active",
  },
];
