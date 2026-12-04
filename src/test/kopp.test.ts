import { describe, expect, it } from "vitest";
import { business, openingHours } from "@/lib/kopp";

describe("KOPP business details", () => {
  it("uses the supplied street address", () => {
    expect(business.address).toBe("Strada Doctor Joseph Lister 12");
  });
  it("calls the supplied café phone number", () => {
    expect(business.telephone).toBe("tel:+40767905126");
  });
  it("uses the supplied contact email", () => {
    expect(business.email).toBe("adinaracea.kopp@gmail.com");
  });
  it("uses only the official Instagram account", () => {
    expect(business.instagram).toBe("https://www.instagram.com/kopp.specialty.coffee/");
  });
  it.each([
    ["Monday", "07:00", "18:00"],
    ["Tuesday", "07:00", "18:00"],
    ["Wednesday", "07:00", "18:00"],
    ["Thursday", "07:00", "18:00"],
    ["Friday", "07:00", "20:00"],
    ["Saturday", "08:00", "20:00"],
    ["Sunday", "08:00", "18:00"],
  ])("keeps confirmed %s hours", (day, open, close) => {
    expect(openingHours.find((hours) => hours.day === day)).toEqual({ day, open, close });
  });
});
