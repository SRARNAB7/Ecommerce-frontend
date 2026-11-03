import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// In local development, Vite forwards /api/<service> to each FastAPI service,
// so the React code always calls /api/... (the same paths it will use when hosted).
const api = (port, service) => ({
  target: `http://localhost:${port}`,
  rewrite: path => path.replace(`/api/${service}`, `/${service}`),
});

const proxy = {
  "/api/users": api(5001, "users"),
  "/api/orders": api(5002, "orders"),
  "/api/products": api(5003, "products"),
};

export default defineConfig({
  plugins: [react()],
  server: { port: 3000, proxy },
  preview: { port: 3000, proxy },
});
