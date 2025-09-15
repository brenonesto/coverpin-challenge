import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function delay(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}

export async function flakyDelay(ms: number, failureRate: number) {
  await delay(ms);
  if (Math.random() < failureRate) {
    throw new Error("flaky");
  }
}
