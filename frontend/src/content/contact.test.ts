import { describe, expect, it } from "vitest";
import { bookingUrl, contactRoutes } from "./contact";

describe("contact routes", () => {
  it("offers booking only once a real https link exists", () => {
    const booking = contactRoutes.find((route) => route.title === "Book a call");
    if (bookingUrl) expect(bookingUrl).toMatch(/^https:\/\//);
    else expect(booking).toBeUndefined();
  });

  it("links out only over https or mailto", () => {
    for (const route of contactRoutes) {
      if ("href" in route) expect(route.href).toMatch(/^(https:\/\/|mailto:)/);
    }
  });
});
