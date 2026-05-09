#!/usr/bin/env node
import { chromium } from "@playwright/test";

const url = process.argv[2] ?? "http://localhost:3000";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });

try {
  await page.goto(url, { waitUntil: "networkidle", timeout: 30_000 });

  const bodyText = await page.locator("body").innerText({ timeout: 5_000 });
  const interactive = await page
    .locator("button, input, textarea, select, a[href], [role='button'], [tabindex]:not([tabindex='-1'])")
    .evaluateAll((nodes) =>
      nodes.map((node) => {
        const rect = node.getBoundingClientRect();
        const style = window.getComputedStyle(node);
        return {
          tag: node.tagName.toLowerCase(),
          role: node.getAttribute("role"),
          type: node.getAttribute("type"),
          name:
            node.getAttribute("aria-label") ??
            node.textContent?.trim().replace(/\s+/g, " ").slice(0, 120) ??
            "",
          disabled: node.hasAttribute("disabled") || node.getAttribute("aria-disabled") === "true",
          visible:
            rect.width > 0 &&
            rect.height > 0 &&
            style.visibility !== "hidden" &&
            style.display !== "none",
          box: {
            x: Math.round(rect.x),
            y: Math.round(rect.y),
            width: Math.round(rect.width),
            height: Math.round(rect.height),
          },
        };
      }),
    );

  let aria = null;
  try {
    aria = await page.locator("body").ariaSnapshot({ timeout: 5_000 });
  } catch (error) {
    aria = `ARIA snapshot unavailable: ${error.message}`;
  }

  console.log(
    JSON.stringify(
      {
        url,
        title: await page.title(),
        bodyText: bodyText.replace(/\s+/g, " ").slice(0, 4000),
        interactive,
        aria,
      },
      null,
      2,
    ),
  );
} finally {
  await browser.close();
}
