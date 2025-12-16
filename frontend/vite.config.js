import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/n8n": {
        target: "https://local.codestore.co",
        changeOrigin: true,
        secure: false,
        configure: (proxy) => {
          proxy.on("proxyReq", (proxyReq, req) => {
            console.log(
              "[Vite proxy] ->",
              req.method,
              req.url,
              "=>",
              proxyReq.getHeader("host")
            );
          });
          proxy.on("proxyRes", (proxyRes, req) => {
            console.log(
              "[Vite proxy] <-",
              req.method,
              req.url,
              "status:",
              proxyRes.statusCode
            );
          });
        },
      },
    },
  },
});
