import { test, expect } from '../fixtures/base';
import { seedServerDocument, uniqueStageId } from '../fixtures/server-seed';
import { createMockScene } from '../fixtures/test-data/generated-scene';
import guide from '../../public/guide-course/en.json';

const workbench = process.env.EUREKA_WORKBENCH_E2E === 'true';

for (const theme of ['light', 'dark'] as const) {
  for (const width of [390, 1440]) {
    test.describe(`${workbench ? 'workbench' : 'classic'} brand ${theme} ${width}`, () => {
      test.use({ viewport: { width, height: 900 } });

      test('renders Eureka chrome, settings, and a persisted classroom', async ({ page }) => {
        test.setTimeout(120_000);
        const pageErrors: string[] = [];
        page.on('pageerror', (error) => pageErrors.push(error.message));
        await page.addInitScript((value) => localStorage.setItem('theme', value), theme);
        await page.route('**/api/github-stars', (route) => route.fulfill({ json: { stars: 7 } }));
        await page.goto(workbench ? '/workspace' : '/');
        // Development tooling can cover the account button; production has no portal.
        await page.addStyleTag({ content: 'nextjs-portal { display: none !important; }' });
        await expect(page).toHaveTitle('Eureka');
        if (workbench && width >= 768) {
          const tour = page.getByTestId('workspace-tour');
          await expect(tour).toBeVisible();
          await expect(tour).toContainText('Welcome to Eureka');
          await page.screenshot({
            path: `e2e/screenshots/22-tour-${theme}-${width}.png`,
            fullPage: true,
          });
          await page.getByTestId('workspace-tour-skip').click();
          await expect(tour).toBeHidden();
        }
        await expect(page.locator('html')).toHaveClass(theme === 'dark' ? /dark/ : /^(?!.*dark)/);
        const logo = page.locator('img[src="/brand/eureka-banner.png"]:visible').first();
        await expect(logo).toBeVisible();
        await expect
          .poll(() => logo.evaluate((img) => (img as HTMLImageElement).naturalWidth))
          .toBe(1024);
        await expect
          .poll(() => page.evaluate(() => getComputedStyle(document.body).fontFamily))
          .toMatch(/Geist/);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
          true,
        );
        const visibleCopy = (await page.locator('body').innerText()).replace(
          'Built on OpenMAIC (MIT)',
          '',
        );
        expect(visibleCopy).not.toMatch(/OpenMAIC/);
        const label = `${workbench ? 'workbench' : 'home'}-${theme}-${width}`;
        await page.screenshot({ path: `e2e/screenshots/22-${label}.png`, fullPage: true });

        if (workbench) {
          const openAccount = async () => {
            if (width < 768 && !(await page.getByTestId('pro-mobile-drawer').isVisible())) {
              await page.getByTestId('pro-mobile-menu').click();
            }
            await page.getByRole('button', { name: 'Account and settings', exact: true }).click();
          };
          await openAccount();
          await page.getByTestId('workspace-account-about').click();
          const about = page.getByTestId('workspace-about');
          await expect(about).toContainText('Built on OpenMAIC (MIT)');
          await expect(about.getByRole('link', { name: 'View on GitHub' })).toHaveAttribute(
            'href',
            'https://github.com/TheVicky1/Eureka',
          );
          await page.screenshot({ path: `e2e/screenshots/22-about-${label}.png`, fullPage: true });
          await about.getByRole('button', { name: 'Close', exact: true }).click();
          await openAccount();
          await page.getByTestId('workspace-account-settings').click();
        } else if (width < 768) {
          await page.getByTestId('home-options-open').click();
          await page.getByRole('button', { name: 'All settings', exact: true }).click();
        } else {
          await page.getByRole('button', { name: 'Settings', exact: true }).click();
        }
        await expect(page.getByTestId('settings-nav-general')).toBeVisible();
        expect(
          (await page.getByRole('dialog').last().innerText()).replaceAll('openmaic.yml', ''),
        ).not.toMatch(/OpenMAIC/);
        await page.screenshot({ path: `e2e/screenshots/22-settings-${label}.png`, fullPage: true });

        const id = uniqueStageId('eureka-brand');
        const scene = createMockScene(id);
        scene.title = 'Projectile motion';
        scene.content.canvas.elements[0].content =
          '<p style="font-size:40px;color:#14162A">Projectile motion</p>';
        scene.actions = [];
        await seedServerDocument(page, {
          stage: {
            ...guide.stage,
            id,
            name: 'Eureka verification',
            description: 'Brand verification',
          },
          scenes: [scene],
        });
        await page.goto(`/classroom/${id}`);
        await page.addStyleTag({ content: 'nextjs-portal { display: none !important; }' });
        await expect(page.locator('[data-playback-stage]')).toBeVisible();
        await expect(
          page
            .getByTestId('classroom-canvas-region')
            .getByText('Projectile motion', { exact: true }),
        ).toBeVisible();
        await expect(page).toHaveTitle('Eureka');
        await page.screenshot({
          path: `e2e/screenshots/22-classroom-${label}.png`,
          fullPage: true,
        });
        expect(pageErrors).toEqual([]);
      });
    });
  }
}

test('serves Eureka browser icons, manifest, and social preview', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('link[rel="manifest"]')).toHaveAttribute('href', '/site.webmanifest');
  const manifest = await (await page.request.get('/site.webmanifest')).json();
  expect(manifest.name).toBe('Eureka');
  expect(manifest.theme_color).toBe('#3155E7');
  for (const href of await page
    .locator('link[rel="icon"], link[rel="apple-touch-icon"]')
    .evaluateAll((links) => links.map((link) => (link as HTMLLinkElement).href))) {
    const response = await page.request.get(href);
    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toMatch(/image/);
  }
  const image = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect(image).toBeTruthy();
  const response = await page.request.get(image!);
  expect(response.ok()).toBe(true);
  expect(response.headers()['content-type']).toContain('image/png');
  expect((await response.body()).byteLength).toBeGreaterThan(10_000);
});

for (const theme of ['light', 'dark'] as const) {
  test(`brands the access-code gate in ${theme} mode`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript((value) => localStorage.setItem('theme', value), theme);
    await page.route('**/api/access-code/status', (route) =>
      route.fulfill({ json: { success: true, enabled: true, authenticated: false } }),
    );
    await page.goto('/');
    await page.addStyleTag({ content: 'nextjs-portal { display: none !important; }' });
    const modal = page.getByTestId('access-code-modal');
    await expect(modal).toBeVisible();
    await expect(modal).toContainText('Eureka');
    await expect(modal).not.toContainText('OpenMAIC');
    await expect(modal.getByRole('textbox')).toBeFocused();
    await page.screenshot({ path: `e2e/screenshots/22-access-code-${theme}.png`, fullPage: true });
  });
}
