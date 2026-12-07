import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

describe("package.json bin", () => {
  it("declares the bin path without a ./ prefix, which npm 11 publish drops from the manifest", () => {
    const pkg = JSON.parse(readFileSync(resolve(process.cwd(), "package.json"), "utf8")) as { bin: Record<string, string> };
    expect(pkg.bin.commitbench).toBe("dist/cli.js");
  });
});
