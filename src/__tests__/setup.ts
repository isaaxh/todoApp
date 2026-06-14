import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

if (typeof crypto.randomUUID !== "function") {
  Object.defineProperty(crypto, "randomUUID", {
    value: () => "00000000-0000-0000-0000-000000000000",
    writable: true,
  });
}
