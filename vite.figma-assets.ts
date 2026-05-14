import { Plugin } from "vite";
import path from "path";

export default function figmaAssets(): Plugin {
  return {
    name: "vite-plugin-figma-assets",
    resolveId(source, importer) {
      if (source.startsWith("figma:")) {
        // Extract the asset path after 'figma:asset/'
        const assetPath = source.replace("figma:asset/", "");
        // Resolve to the actual file path in the assets directory
        return path.resolve(__dirname, "src", "assets", assetPath);
      }
      return null;
    },
  };
}
