import { describe, expect, it } from "vitest";
import { buildCollaborationMailto } from "@/src/lib/mailto";

describe("buildCollaborationMailto", () => {
  it("addresses Nam and includes the proposal prompts", () => {
    const href = buildCollaborationMailto("nam2002.NN@gmail.com");
    const decoded = decodeURIComponent(href);

    expect(decoded).toContain("mailto:nam2002.NN@gmail.com");
    expect(decoded).toContain("Collaboration proposal for Nam Pham");
    expect(decoded).toContain("Brand:");
    expect(decoded).toContain("Campaign goal:");
    expect(decoded).toContain("Usage requirements:");
    expect(decoded).toContain("Budget:");
  });
});
