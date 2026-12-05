import { expect, test, type Page } from './test';

const NAME = 'Diagram as code';
const SLACK = 3;
const STEP = 16;

const panel = (page: Page) => page.getByRole('complementary', { name: NAME });
const width = async (page: Page): Promise<number> => Math.round((await panel(page).boundingBox())!.width);

async function openCode(page: Page): Promise<void> {
  await page.getByRole('toolbar', { name: 'Workspace', exact: true }).getByRole('button', { name: NAME }).click();
  await expect(panel(page)).toBeVisible();
}

test('the right dock resizes by drag and keyboard, survives reload, and cancels on Escape @gate', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.waitForSelector('[data-testid="v2-canvas"]');
  await openCode(page);
  const separator = page.getByTestId('v2-panel-resizer');
  await expect(separator).toBeVisible();

  const initial = await width(page);
  const handle = (await separator.boundingBox())!;
  const x = handle.x + handle.width / 2;
  const y = handle.y + handle.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - 120, y, { steps: 10 });
  await page.mouse.up();
  const dragged = initial + 120;
  await expect.poll(() => width(page)).toBeGreaterThanOrEqual(dragged - SLACK);
  await expect.poll(() => width(page)).toBeLessThanOrEqual(dragged + SLACK);
  await expect(page.locator('.ofk-v2')).not.toHaveAttribute('data-panel-resizing', 'true');

  // The width is a browser preference, so a reload keeps it once the panel is opened again.
  await page.reload();
  await page.waitForSelector('[data-testid="v2-canvas"]');
  await openCode(page);
  await expect.poll(() => width(page)).toBeGreaterThanOrEqual(dragged - SLACK);
  await expect.poll(() => width(page)).toBeLessThanOrEqual(dragged + SLACK);

  await separator.focus();
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => width(page)).toBeGreaterThanOrEqual(dragged + STEP - SLACK);
  await expect.poll(() => width(page)).toBeLessThanOrEqual(dragged + STEP + SLACK);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => width(page)).toBeGreaterThanOrEqual(dragged - SLACK);
  await expect.poll(() => width(page)).toBeLessThanOrEqual(dragged + SLACK);

  // Escape mid-drag throws away the preview and gives focus back to the separator.
  const again = (await separator.boundingBox())!;
  const x2 = again.x + again.width / 2;
  const y2 = again.y + again.height / 2;
  await page.mouse.move(x2, y2);
  await page.mouse.down();
  await page.mouse.move(x2 - 90, y2, { steps: 8 });
  await expect.poll(() => width(page)).toBeGreaterThanOrEqual(dragged + 60);
  await page.keyboard.press('Escape');
  await expect.poll(() => width(page)).toBe(dragged);
  await expect(separator).toBeFocused();
  await expect(page.locator('.ofk-v2')).not.toHaveAttribute('data-panel-resizing', 'true');
  await page.mouse.up();
});
