import { test, expect } from '@playwright/test'

// Le décor de fond dépasse sous l'écran : le cadre de la page de l'assistant ne doit pas pouvoir défiler, même par le code.
test('assistant : le cadre de la page ne défile pas', async ({ page, baseURL }) => {
  await page.setViewportSize({ width: 1512, height: 768 })
  await page.context().addCookies([{ name: 'leya_session', value: '1', url: baseURL! }, { name: 'leya_role', value: 'patient', url: baseURL! }])
  await page.goto('/chatbot')
  await expect(page.getByRole('textbox', { name: 'Votre message à Léya' })).toBeVisible()
  const position = await page.evaluate(() => {
    const cadre = document.querySelector('main')!.parentElement!
    cadre.scrollTop = 500
    return cadre.scrollTop
  })
  expect(position).toBe(0)
})
