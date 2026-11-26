export function inferZod(val: unknown, indent = 0): string {
  const pad = "  ".repeat(indent);
  if (val === null) return "z.null()";
  if (typeof val === "string") return "z.string()";
  if (typeof val === "number") return "z.number()";
  if (typeof val === "boolean") return "z.boolean()";
  if (Array.isArray(val)) {
    const inner = val.length > 0 ? inferZod(val[0], indent) : "z.unknown()";
    return `z.array(${inner})`;
  }
  if (typeof val === "object") {
    const entries = Object.entries(val as Record<string, unknown>);
    if (entries.length === 0) return "z.record(z.unknown())";
    const lines = entries.map(([k, v]) => `${pad}  ${k}: ${inferZod(v, indent + 1)},`);
    return `z.object({\n${lines.join("\n")}\n${pad}})`;
  }
  return "z.unknown()";
}
