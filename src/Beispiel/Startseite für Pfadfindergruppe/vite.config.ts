import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    extensions: [".js", ".jsx", ".ts", ".tsx", ".json"],
    alias: {
      "vaul@1.1.2": "vaul",
      "sonner@2.0.3": "sonner",
      "recharts@2.15.2": "recharts",
      "react-resizable-panels@2.1.7": "react-resizable-panels",
      "react-hook-form@7.55.0": "react-hook-form",
      "react-day-picker@8.10.1": "react-day-picker",
      "next-themes@0.4.6": "next-themes",
      "lucide-react@0.487.0": "lucide-react",
      "input-otp@1.4.2": "input-otp",
      "figma:asset/d7cef4297b572f183d6fa303b0c12989c9da59b5.png": path.resolve(
        __dirname,
        "./src/assets/d7cef4297b572f183d6fa303b0c12989c9da59b5.png",
      ),
      "figma:asset/d6e81e916b70e318b2ffde8f3a6d28205fab4215.png": path.resolve(
        __dirname,
        "./src/assets/d6e81e916b70e318b2ffde8f3a6d28205fab4215.png",
      ),
      "figma:asset/d579280f18d932ef5af309af775d22c7b63f1ccb.png": path.resolve(
        __dirname,
        "./src/assets/d579280f18d932ef5af309af775d22c7b63f1ccb.png",
      ),
      "figma:asset/bb2addb1b1c2288bf58e453058c13d80f3e89471.png": path.resolve(
        __dirname,
        "./src/assets/bb2addb1b1c2288bf58e453058c13d80f3e89471.png",
      ),
      "figma:asset/a45661cd0aa6621a200399cbe91328ffa4666f2b.png": path.resolve(
        __dirname,
        "./src/assets/a45661cd0aa6621a200399cbe91328ffa4666f2b.png",
      ),
      "figma:asset/a0d590e82b649763bc477a9c6c8abe1545318a1e.png": path.resolve(
        __dirname,
        "./src/assets/a0d590e82b649763bc477a9c6c8abe1545318a1e.png",
      ),
      "figma:asset/93c5798398356cacf5ca8577fe60e89ae7e4c966.png": path.resolve(
        __dirname,
        "./src/assets/93c5798398356cacf5ca8577fe60e89ae7e4c966.png",
      ),
      "figma:asset/90d0b54e41e750c61b5055ef1e32da4c54f797aa.png": path.resolve(
        __dirname,
        "./src/assets/90d0b54e41e750c61b5055ef1e32da4c54f797aa.png",
      ),
      "figma:asset/8997c3d4f00b7dd638f088ce1016a67d883f4c73.png": path.resolve(
        __dirname,
        "./src/assets/8997c3d4f00b7dd638f088ce1016a67d883f4c73.png",
      ),
      "figma:asset/57409b2091f4079a37335871134cbff02bf8b509.png": path.resolve(
        __dirname,
        "./src/assets/57409b2091f4079a37335871134cbff02bf8b509.png",
      ),
      "figma:asset/5556b24e8df09536a15db881b466deb80bd510db.png": path.resolve(
        __dirname,
        "./src/assets/5556b24e8df09536a15db881b466deb80bd510db.png",
      ),
      "figma:asset/5174fb93f5743f00f1d99636a83091358458c025.png": path.resolve(
        __dirname,
        "./src/assets/5174fb93f5743f00f1d99636a83091358458c025.png",
      ),
      "figma:asset/15b2424ee2a63a4684f33a828d861183bbbfdb53.png": path.resolve(
        __dirname,
        "./src/assets/15b2424ee2a63a4684f33a828d861183bbbfdb53.png",
      ),
      "embla-carousel-react@8.6.0": "embla-carousel-react",
      "cmdk@1.1.1": "cmdk",
      "class-variance-authority@0.7.1": "class-variance-authority",
      "@radix-ui/react-tooltip@1.1.8": "@radix-ui/react-tooltip",
      "@radix-ui/react-toggle@1.1.2": "@radix-ui/react-toggle",
      "@radix-ui/react-toggle-group@1.1.2": "@radix-ui/react-toggle-group",
      "@radix-ui/react-tabs@1.1.3": "@radix-ui/react-tabs",
      "@radix-ui/react-switch@1.1.3": "@radix-ui/react-switch",
      "@radix-ui/react-slot@1.1.2": "@radix-ui/react-slot",
      "@radix-ui/react-slider@1.2.3": "@radix-ui/react-slider",
      "@radix-ui/react-separator@1.1.2": "@radix-ui/react-separator",
      "@radix-ui/react-select@2.1.6": "@radix-ui/react-select",
      "@radix-ui/react-scroll-area@1.2.3": "@radix-ui/react-scroll-area",
      "@radix-ui/react-radio-group@1.2.3": "@radix-ui/react-radio-group",
      "@radix-ui/react-progress@1.1.2": "@radix-ui/react-progress",
      "@radix-ui/react-popover@1.1.6": "@radix-ui/react-popover",
      "@radix-ui/react-navigation-menu@1.2.5":
        "@radix-ui/react-navigation-menu",
      "@radix-ui/react-menubar@1.1.6": "@radix-ui/react-menubar",
      "@radix-ui/react-label@2.1.2": "@radix-ui/react-label",
      "@radix-ui/react-hover-card@1.1.6": "@radix-ui/react-hover-card",
      "@radix-ui/react-dropdown-menu@2.1.6": "@radix-ui/react-dropdown-menu",
      "@radix-ui/react-dialog@1.1.6": "@radix-ui/react-dialog",
      "@radix-ui/react-context-menu@2.2.6": "@radix-ui/react-context-menu",
      "@radix-ui/react-collapsible@1.1.3": "@radix-ui/react-collapsible",
      "@radix-ui/react-checkbox@1.1.4": "@radix-ui/react-checkbox",
      "@radix-ui/react-avatar@1.1.3": "@radix-ui/react-avatar",
      "@radix-ui/react-aspect-ratio@1.1.2": "@radix-ui/react-aspect-ratio",
      "@radix-ui/react-alert-dialog@1.1.6": "@radix-ui/react-alert-dialog",
      "@radix-ui/react-accordion@1.2.3": "@radix-ui/react-accordion",
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    target: "esnext",
    outDir: "build",
  },
  server: {
    port: 3000,
    open: true,
  },
});
