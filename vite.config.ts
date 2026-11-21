import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  optimizeDeps: {
    // Simulyator faqat sud zaliga kirganda (lazy) yuklanadi — uning paketlarini
    // oldindan tayyorlab qo'yamiz, aks holda dev rejimda birinchi kirishda
    // "Outdated Optimize Dep" (504) xatosi chiqadi.
    entries: ["index.html", "src/simulator/SimulatorApp.tsx"],
    include: [
      "three",
      "@react-three/fiber",
      "@react-three/drei",
      "@react-three/postprocessing",
      "postprocessing",
      "zustand",
      "three/examples/jsm/loaders/FBXLoader.js",
      "three/examples/jsm/utils/SkeletonUtils.js",
      "three/examples/jsm/utils/BufferGeometryUtils.js",
    ],
    exclude: ["@sparkjsdev/spark"],
  },
  server: { port: 5180, host: true },
});
