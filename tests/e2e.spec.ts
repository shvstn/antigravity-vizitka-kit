import { expect, test } from '@playwright/test';

test.describe('E2E: пользовательские сценарии сайта-визитки Тани Кононовой', () => {
  test('единый CTA «Обсудить проект» и прямые контакты Telegram / MAX работают корректно', async ({
    page,
  }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    const heroCta = page.locator('#hero').getByRole('link', { name: 'Обсудить проект' });
    await expect(heroCta).toBeVisible();
    await heroCta.click();

    const contact = page.locator('#contact');
    await expect(contact).toBeVisible();
    await expect(contact.getByText('Давайте обсудим ваш проект')).toBeVisible();

    const tgLink = contact.locator('a[href="https://t.me/tanya_kononova"]');
    await expect(tgLink).toBeVisible();
    await expect(tgLink).toContainText('@tanya_kononova');

    const copyBtn = contact.getByRole('button', { name: 'Скопировать номер' });
    await expect(copyBtn).toBeVisible();
    await copyBtn.click();
    await expect(contact.getByRole('button', { name: 'Номер скопирован' })).toBeVisible();

    await expect(contact.getByText('Работаю как ИП, возможна работа по договору ГПХ.')).toBeVisible();
  });

  test('блок работ содержит живой проект и ссылку на Telegram-канал портфолио', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    const cases = page.locator('#cases');
    const liveLink = cases.locator('a[href="https://svetlana-psycholog-qr18.zai-ai.site/"]');
    await expect(liveLink).toBeVisible();

    const channelLinks = cases.locator('a[href="https://t.me/design_tanya_k"]');
    expect(await channelLinks.count()).toBeGreaterThanOrEqual(5);
  });

  test('мобильная навигация имеет достаточный тач-таргет и открывает меню', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/', { waitUntil: 'networkidle' });

    const menuButton = page.getByRole('button', { name: 'Открыть меню' });
    await expect(menuButton).toBeVisible();
    const box = await menuButton.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);

    await menuButton.click();
    const mobileNav = page.locator('#mobile-navigation');
    await expect(mobileNav).toBeVisible();

    await mobileNav.getByRole('link', { name: 'Работы' }).click();
    await expect(mobileNav).toBeHidden();
  });

  test('при prefers-reduced-motion: reduce контент сразу видим и автозапуск плееров отключён', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/', { waitUntil: 'networkidle' });

    const h1 = page.locator('h1');
    await expect(h1).toBeVisible();
    const h1Opacity = await h1.evaluate((el) => getComputedStyle(el).opacity);
    expect(h1Opacity).toBe('1');

    const contactSection = page.locator('#contact');
    await contactSection.scrollIntoViewIfNeeded();
    const contactOpacity = await contactSection.evaluate((el) => getComputedStyle(el).opacity);
    expect(contactOpacity).toBe('1');

    const autoplayAttrs = await page
      .locator('hyperframes-player')
      .evaluateAll((els) => els.map((el) => el.hasAttribute('autoplay')));
    expect(autoplayAttrs).toEqual([false, false]);
  });
});
