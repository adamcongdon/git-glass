import { describe, expect, test } from "bun:test";
import { ConfigSchema, resolveBindHost } from "../lib/config";

describe("bind host (ACH-0013)", () => {
  test("default is loopback: no env, no config", () => {
    expect(resolveBindHost(undefined, undefined)).toBe("127.0.0.1");
  });
  test("schema default is loopback", () => {
    expect(ConfigSchema.parse({}).bindHost).toBe("127.0.0.1");
  });
  test("LAN only when config opts in", () => {
    expect(resolveBindHost(undefined, "0.0.0.0")).toBe("0.0.0.0");
  });
  test("env wins over config, both ways", () => {
    expect(resolveBindHost("0.0.0.0", "127.0.0.1")).toBe("0.0.0.0");
    expect(resolveBindHost(" 127.0.0.1 ", "0.0.0.0")).toBe("127.0.0.1");
  });
  test("junk env or config never opens the LAN", () => {
    expect(resolveBindHost("::", undefined)).toBe("127.0.0.1");
    expect(resolveBindHost(undefined, "garbage")).toBe("127.0.0.1");
  });
});
