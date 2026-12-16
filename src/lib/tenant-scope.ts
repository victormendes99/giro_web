export function byTenantId<T extends { tenant_id: string }>(
  items: T[],
  tenantId: string,
): T[] {
  return items.filter((item) => item.tenant_id === tenantId);
}
