import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

/**
 * EmDash 1.5 adds co-editing rooms backed by one Durable Object per edited
 * entry. The feature stays off until `coEditing` is enabled, but the Worker has
 * to declare and re-export the class for the binding to resolve.
 */

const cfConfig = readFileSync(
	new URL("../cloudflare.config.ts", import.meta.url),
	"utf8",
);
const worker = readFileSync(
	new URL("../src/worker.ts", import.meta.url),
	"utf8",
);

test("cloudflare.config.ts binds the co-editing Durable Object", () => {
	assert.match(
		cfConfig,
		/EMDASH_ROOMS:\s*bindings\.durableObject\(\{[^}]*exportName:\s*"EmDashRoom"[^}]*\}\)/s,
	);
});

test("cloudflare.config.ts exports the SQLite-backed room class", () => {
	assert.match(
		cfConfig,
		/EmDashRoom:\s*exports\.durableObject\(\{\s*storage:\s*"sqlite"\s*\}\)/s,
	);
});

test("the Worker entrypoint re-exports the room class", () => {
	assert.match(worker, /export\s*\{[^}]*\bEmDashRoom\b[^}]*\}/s);
});
