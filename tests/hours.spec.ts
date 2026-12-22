import { expect, test } from "@playwright/test";
import { getBookingDays, getOpenStatus } from "../lib/hours";

test("Saturday opens at 3 PM and holidays are closed", () => {
  const at = (day: number, hour: number) => new Date(2026, 11, day, hour);
  expect(getOpenStatus(at(26, 15)).isOpen).toBe(true);
  expect(getOpenStatus(at(26, 14))).toEqual({ isOpen: false, text: "Opens today at 3 PM" });
  expect(getOpenStatus(at(22, 16)).text).toBe("Opens today at 5 PM");
  expect(getOpenStatus(at(24, 18))).toEqual({ isOpen: false, text: "Opens Saturday at 3 PM" });
  const days = getBookingDays(at(23, 9)).map((d) => d.key);
  expect(days.slice(0, 3)).toEqual(["2026-12-23", "2026-12-26", "2026-12-27"]);
  expect(getBookingDays(at(23, 9))[1].slots).toHaveLength(4);
});
