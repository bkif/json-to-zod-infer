import "./style.css";
import { inferZod } from "./core/inferSchema";

const root = document.getElementById("app")!;
root.innerHTML = `
  <div class="mx-auto max-w-4xl p-6">
    <h1 class="text-xl font-bold text-white">JSON to Zod Infer</h1>
    <div class="mt-4 grid gap-4 md:grid-cols-2">
      <textarea id="json-in" class="h-72 rounded-lg border border-white/15 bg-slate-900 p-3 font-mono text-xs text-slate-100">{"id": 1, "name": "Alice", "tags": ["dev"]}</textarea>
      <pre id="zod-out" class="h-72 overflow-auto rounded-lg border border-white/15 bg-slate-900 p-3 font-mono text-xs text-emerald-300"></pre>
    </div>
  </div>
`;

const jsonIn = root.querySelector<HTMLTextAreaElement>("#json-in")!;
const zodOut = root.querySelector<HTMLElement>("#zod-out")!;

const update = () => {
  try {
    const parsed = JSON.parse(jsonIn.value);
    zodOut.textContent = `const schema = ${inferZod(parsed)};`;
  } catch (err) {
    zodOut.textContent = `Invalid JSON: ${err instanceof Error ? err.message : "parse error"}`;
  }
};
jsonIn.addEventListener("input", update);
update();
