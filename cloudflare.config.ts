import { bindings, defineConfig, exports, triggers } from "cf/config";

export default defineConfig({
	worker: {
		name: "abricocotier-emd-blog",
		entrypoint: "./src/worker.ts",
		compatibilityDate: "2026-02-24",
		compatibilityFlags: ["nodejs_compat"],
		env: {
			DB: bindings.d1({
				name: "abricocotier-v2-d1",
				id: "1533ebc3-7e3d-4d9b-a19f-7011b7aece4c",
			}),
			MEDIA: bindings.r2({
				name: "abricocotier-v2-r2",
			}),
			// Co-editing rooms, one Durable Object per entry being edited
			EMDASH_ROOMS: bindings.durableObject({
				worker: "abricocotier-emd-blog",
				exportName: "EmDashRoom",
			}),
			// Sandboxed plugins require Worker Loader, available on Workers paid plans. Uncomment to enable:
			// LOADER: bindings.workerLoader(),
		},
		exports: {
			EmDashRoom: exports.durableObject({ storage: "sqlite" }),
		},
		// General maintenance cron trigger (every 30 minutes)
		triggers: [triggers.scheduled({ schedule: "*/30 * * * *" })],
	},
});
