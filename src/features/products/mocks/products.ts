import { DEFAULT_TENANT_ID } from "@/features/tenants/types/tenant";
import type { Product } from "@/features/products/types/product";

export const productsMock: Product[] = [
  {
    id: "prod_1",
    tenant_id: DEFAULT_TENANT_ID,
    name: "Iogurte Natural 170g",
    sku: "LAC-001",
    brand: "Aurora Dairy",
    status: "active",
  },
  {
    id: "prod_2",
    tenant_id: DEFAULT_TENANT_ID,
    name: "Leite Integral 1L",
    sku: "LAC-014",
    brand: "Fazenda Boa",
    status: "active",
  },
  {
    id: "prod_3",
    tenant_id: DEFAULT_TENANT_ID,
    name: "Pão de Forma",
    sku: "PAD-003",
    brand: "Padaria Sul",
    status: "active",
  },
  {
    id: "prod_4",
    tenant_id: DEFAULT_TENANT_ID,
    name: "Queijo Minas 500g",
    sku: "LAC-022",
    brand: "Aurora Dairy",
    status: "active",
  },
  {
    id: "prod_5",
    tenant_id: DEFAULT_TENANT_ID,
    name: "Presunto Fatiado 200g",
    sku: "FRI-008",
    brand: "FriGol",
    status: "active",
  },
  {
    id: "prod_6",
    tenant_id: DEFAULT_TENANT_ID,
    name: "Suco de Laranja 1L",
    sku: "BEB-011",
    brand: "Citrus Sol",
    status: "inactive",
  },
  {
    id: "prod_7",
    tenant_id: "ten_verde",
    name: "Arroz Verde 5kg",
    sku: "GRN-001",
    brand: "Verde Campo",
    status: "active",
  },
];
