import { test, expect } from '@playwright/test'

test('le premier élément au clavier permet d\'aller directement au contenu', async ({ page }) => {
  for (const path of ['/', '/medecines', '/login']) {
    await page.goto(path)
    await page.waitForFunction(() => Boolean((document.querySelector('#__nuxt') as any)?.__vue_app__))
    await page.keyboard.press('Tab')
    const lien = page.getByRole('link', { name: 'Aller au contenu' })
    await expect(lien, path).toBeFocused()
    await lien.press('Enter')
    await expect(page.locator('main').first(), path).toBeFocused()
  }
})
