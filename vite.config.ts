import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  // 8092 is deliberate. Neighbourhood: 8080 obney, 8081 reasonstack site,
  // 8082 design, 8085 silo, 8090 brand, 8091 reasonstack-ui. Prefer
  // `./portless.sh` so this gets its own hostname instead of a port.
  server: { port: 8092, strictPort: true, host: true },
  plugins: [react()],
  resolve: {
    alias: {
      // Registry components import `@/lib/utils` — the same specifier they will
      // use once copied into a consumer site. Keep this alias identical there.
      "@": path.resolve(__dirname, "./src"),
      "@registry": path.resolve(__dirname, "./registry"),
    },
  },
});
