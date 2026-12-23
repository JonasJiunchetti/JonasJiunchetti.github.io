import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';

const sections = ['work', 'projects', 'services', 'experience', 'contact'];

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  return errors;
}

/** Whether the page replaced the still light with the drawn one. */
function lightState(page: Page) {
  return page.locator('canvas').getAttribute('data-live');
}

test('the page opens with its styles and without errors', async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto('/');

  await expect(page).toHaveTitle('Jonas Jiunchetti, full stack developer');
  await expect(page.getByRole('heading', { level: 1, name: 'Jonas Jiunchetti' })).toBeVisible();
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(7, 10, 11)');
  await expect
    .poll(() => page.evaluate(() => document.fonts.check('16px "Geist Variable"')))
    .toBe(true);
  expect(errors).toEqual([]);
});

test('the page asks nothing from other sites and sets no cookies', async ({ page, context }) => {
  const hosts = new Set<string>();
  page.on('request', (request) => hosts.add(new URL(request.url()).host));
  await page.goto('/', { waitUntil: 'networkidle' });

  expect([...hosts].filter(Boolean)).toEqual([new URL(page.url()).host]);
  expect(await context.cookies()).toEqual([]);
});

for (const language of ['English', 'Português']) {
  test(`the page in ${language} fits the width and is accessible`, async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: language }).click();

    for (const width of [page.viewportSize()!.width, 320]) {
      await page.setViewportSize({ width, height: 800 });
      // Clipped content would not make the page wider, so each element is measured too.
      const tooWide = await page.evaluate(() =>
        [...document.querySelectorAll('main :is(h1, h2, h3, p, a, button, li, pre, figure)')]
          .filter((element) => element.getBoundingClientRect().right > innerWidth + 1)
          .map((element) => element.textContent),
      );
      expect(tooWide).toEqual([]);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
      ).toBeLessThanOrEqual(0);
    }

    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations).toEqual([]);
  });
}

test('the first screen shows the name, the role and the main action', async ({ page }, {
  project,
}) => {
  await page.setViewportSize(
    project.name === 'mobile' ? { width: 390, height: 844 } : { width: 1366, height: 768 },
  );
  await page.goto('/');

  for (const language of ['English', 'Português']) {
    await page.getByRole('button', { name: language }).click();
    const introduction = page.locator('#introduction');
    await expect(introduction.getByRole('heading', { level: 1 })).toBeInViewport({ ratio: 1 });
    await expect(introduction.getByText(/^(Full stack developer|Desenvolvedor)/)).toBeInViewport({
      ratio: 1,
    });
    for (const target of ['#work', '#contact']) {
      await expect(introduction.locator(`a[href="${target}"]`)).toBeInViewport({ ratio: 1 });
    }
  }
});

test('switching the language keeps the scroll position', async ({ page }) => {
  await page.goto('/#contact');
  await expect(page.getByRole('heading', { name: 'Let’s talk' })).toBeInViewport();

  await page.getByRole('button', { name: 'Português' }).click();
  await expect(page.getByRole('heading', { name: 'Vamos conversar' })).toBeInViewport();
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
});

test('every header link brings its section into view below the header', async ({ page }, {
  project,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  for (const id of sections) {
    if (project.name === 'mobile') await page.getByRole('button', { name: 'Open menu' }).click();
    await page.getByRole('navigation').locator(`a[href="#${id}"]:visible`).click();

    const heading = page.locator(`#${id}-title`);
    await expect(heading).toBeInViewport({ ratio: 1 });
    const header = (await page.getByRole('banner').boundingBox())!;
    expect((await heading.boundingBox())!.y).toBeGreaterThanOrEqual(header.y + header.height);
  }
});

test('Escape closes the phone menu and returns the focus', async ({ page }, { project }) => {
  test.skip(project.name !== 'mobile', 'The menu exists only on small screens');
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(page.locator('#menu')).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(page.locator('#menu')).toBeHidden();
  await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
});

test('the skip link is the first stop and leads to the content', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();

  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
});

test('the light is drawn, and a lost graphics context leaves the still version', async ({
  page,
}) => {
  const errors = collectErrors(page);
  await page.goto('/');
  await expect.poll(() => lightState(page)).toBe('true');

  await page
    .locator('canvas')
    .evaluate((canvas: HTMLCanvasElement) =>
      canvas.getContext('webgl2')!.getExtension('WEBGL_lose_context')!.loseContext(),
    );
  await expect.poll(() => lightState(page)).toBe('false');
  await expect(page.getByTestId('still-light')).toHaveCSS('opacity', '1');
  expect(errors).toEqual([]);
});

test('the light stops drawing off screen', async ({ page }) => {
  await page.addInitScript(() => {
    const original = WebGL2RenderingContext.prototype.drawArrays;
    Object.assign(window, { draws: 0 });
    WebGL2RenderingContext.prototype.drawArrays = function (...args) {
      (window as unknown as { draws: number }).draws += 1;
      original.apply(this, args);
    };
  });
  const draws = () => page.evaluate(() => (window as unknown as { draws: number }).draws);
  await page.goto('/');
  await expect.poll(draws).toBeGreaterThan(3);

  await page.locator('#contact').scrollIntoViewIfNeeded();
  await expect(page.locator('#introduction')).not.toBeInViewport();
  await page.waitForTimeout(300);
  const before = await draws();
  await page.waitForTimeout(500);
  expect(await draws()).toBe(before);
});

test('without WebGL2 the still light is shown', async ({ page }) => {
  const errors = collectErrors(page);
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.goto('/', { waitUntil: 'networkidle' });

  expect(await lightState(page)).toBe('false');
  await expect(page.getByTestId('still-light')).toHaveCSS('opacity', '1');
  expect(errors).toEqual([]);
});

test('with reduced motion nothing moves', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'networkidle' });

  expect(await lightState(page)).toBe('false');
  await expect(page.getByRole('button', { name: 'Pause the changing words' })).toHaveCount(0);
  await page.waitForTimeout(3000);
  await expect(page.getByTestId('rotating-word')).toHaveText('payment gateways');
});

test('a delivery can be chosen', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('tab', { name: 'Notifications and reminders' }).click();
  await expect(page.getByRole('tabpanel')).toContainText('recovered automatically');
  await expect(page.locator('[data-drawing="notifications"]')).toBeVisible();
});

test('the CV follows the language and the contact links are right', async ({ page, request }) => {
  await page.goto('/');
  for (const [language, code] of [
    ['English', 'en'],
    ['Português', 'pt'],
  ] as const) {
    await page.getByRole('button', { name: language }).click();
    const address = await page.locator('a[download]').getAttribute('href');
    expect(address).toBe(`/cv/jonas-jiunchetti-cv-${code}.pdf`);
    const file = await request.get(address!);
    expect(file.headers()['content-type']).toContain('application/pdf');
    expect((await file.body()).subarray(0, 5).toString()).toBe('%PDF-');
  }

  const contact = page.locator('#contact');
  await expect(contact.locator('a[href="mailto:jonas.jiunchetti@outlook.com"]')).toBeVisible();
  await expect(
    contact.locator('a[href="https://www.linkedin.com/in/jonasjiunchetti"]'),
  ).toBeVisible();
  for (const repository of ['ai-sql-bi-builder', 'docrag-chat']) {
    await expect(
      page.locator(`a[href="https://github.com/JonasJiunchetti/${repository}"]`),
    ).toBeVisible();
  }
});
