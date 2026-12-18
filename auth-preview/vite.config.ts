import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL("..", import.meta.url));

export default defineConfig({
	root: projectRoot,
	cacheDir: fileURLToPath(new URL("./node_modules/.vite", import.meta.url)),
	plugins: [
		react(),
		{
			name: "wandrly-auth-route-fallback",
			configureServer(server) {
				server.middlewares.use((request, _response, next) => {
					const route = request.url?.split("?")[0] ?? "";
					if (/^\/auth-preview\/(login|signup|account|logout)\/?$/.test(route)) {
						request.url = "/auth-preview/index.html";
					}
					next();
				});
			},
		},
	],
	server: { fs: { allow: [projectRoot] } },
	build: {
		outDir: fileURLToPath(new URL("./dist", import.meta.url)),
		emptyOutDir: true,
		rollupOptions: {
			input: {
				site: fileURLToPath(new URL("../index.html", import.meta.url)),
				auth: fileURLToPath(new URL("./index.html", import.meta.url)),
			},
		},
	},
});
