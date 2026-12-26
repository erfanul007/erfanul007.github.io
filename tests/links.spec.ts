import { expect, test } from '@playwright/test';

test('every outside link opens', async ({ page, request }) => {
  test.setTimeout(120_000);
  await page.goto('/');
  const urls = await page.locator('a[href^="http"]').evaluateAll((all) => [...new Set(all.map((a) => (a as HTMLAnchorElement).href))]);
  expect(urls.length).toBeGreaterThan(10);
  for (const url of urls) {
    const status = await request.get(url).then((r) => r.status(), (e) => String(e));
    // Codeforces and LinkedIn turn scripts away with 403 and 999. The report lists those to open by hand.
    if (status === 403 || status === 999) test.info().annotations.push({ type: 'open by hand', description: url });
    else expect.soft(status, url).toBe(200);
  }
});
