import { createRequire } from "node:module";

import { describe, expect, it } from "vitest";

const require = createRequire(import.meta.url);

describe("dependency compatibility", () => {
  it("expands brace patterns through ESLint's installed minimatch", () => {
    const fromESLint = createRequire(require.resolve("eslint"));
    const { braceExpand } = fromESLint("minimatch") as {
      braceExpand: (pattern: string) => string[];
    };

    expect(braceExpand("episode-{1,2}.json")).toEqual(["episode-1.json", "episode-2.json"]);
    expect(braceExpand("job-{a,b}.json")).toEqual(["job-a.json", "job-b.json"]);
  });
});
