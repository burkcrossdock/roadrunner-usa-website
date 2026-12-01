export function warehouseHiringOpen() {
  return process.env.WAREHOUSE_HIRING?.trim().toLowerCase() !== "off";
}
