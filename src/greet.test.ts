import { expect, it } from "vite-plus/test";

import { greet } from "./greet";

it("greets by name", () => {
  expect(greet("World")).toBe("Hello, World!");
});
