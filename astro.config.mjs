import { defineConfig } from "astro/config";
import react from "@astrojs/react";

import tailwind from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
	site: "https://jcu25.github.io",
	integrations: [react()],
	vite: {
		plugins: [tailwind()],
	},
});
