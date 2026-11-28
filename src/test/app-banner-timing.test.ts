import { afterEach, expect, it, vi } from "vitest";
import { scheduleAppBanner } from "@/components/youku/app-banner-timing";

afterEach(() => vi.useRealTimers());

it("waits 15 seconds before showing the download app banner", () => {
  vi.useFakeTimers();
  const show = vi.fn();
  scheduleAppBanner(show);
  vi.advanceTimersByTime(14_999);
  expect(show).not.toHaveBeenCalled();
  vi.advanceTimersByTime(1);
  expect(show).toHaveBeenCalledTimes(1);
});