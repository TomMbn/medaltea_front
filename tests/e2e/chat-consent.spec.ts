import { test, expect, type Page } from '@playwright/test'

// Aucun appel réel : la session est simulée par le témoin d'interface et la route de l'assistant est remplacée.
async function ouvrirChat(page: Page, baseURL: string | undefined, query = '') {
  const envois: Record<string, unknown>[] = []
  await page.context().addCookies([
    { name: 'leya_session', value: '1', url: baseURL! },
    { name: 'leya_role', value: 'patient', url: baseURL! },
  ])
  await page.route('**/api/chat', async (route) => {
    envois.push(route.request().postDataJSON())
    await route.fulfill({ contentType: 'text/plain', body: 'Réponse de test.' })
  })
  await page.goto(`/chatbot${query}`)
  await page.waitForFunction(() => Boolean((document.querySelector('#__nuxt') as any)?.__vue_app__))
  return envois
}

const saisie = (page: Page) => page.getByRole('textbox', { name: 'Votre message à Léya' })
const accorder = async (page: Page) => {
  await page.getByRole('checkbox', { name: /j’accepte que mes messages/ }).check()
  await page.getByRole('button', { name: 'Commencer la conversation' }).click()
}

test.describe('assistant : consentement explicite', () => {
  test('rien ne peut être envoyé avant l\'accord', async ({ page, baseURL }) => {
    const envois = await ouvrirChat(page, baseURL)
    await expect(saisie(page)).toBeDisabled()
    // les suggestions n'apparaissent qu'après l'accord, à sa place
    await expect(page.getByRole('button', { name: 'Soulager mon stress' })).toHaveCount(0)
    await expect(page.getByRole('button', { name: 'Commencer la conversation' })).toBeDisabled()
    expect(envois).toHaveLength(0)
  })

  test('après l\'accord, le message part avec la version acceptée ; l\'accord est retenu puis retirable', async ({ page, baseURL }) => {
    const envois = await ouvrirChat(page, baseURL)
    await accorder(page)
    await saisie(page).fill('Je dors mal')
    await saisie(page).press('Enter')
    await expect(page.getByText('Réponse de test.')).toBeVisible()
    expect(envois[0]?.consent).toBeTruthy()

    await page.reload()
    await expect(saisie(page)).toBeEnabled()
    await page.getByRole('button', { name: 'Retirer mon accord' }).click()
    await expect(saisie(page)).toBeDisabled()
  })

  test('une question passée dans l\'adresse attend l\'accord', async ({ page, baseURL }) => {
    const envois = await ouvrirChat(page, baseURL, '?q=Je%20dors%20mal')
    await expect(saisie(page)).toHaveValue('Je dors mal')
    expect(envois).toHaveLength(0)
    await accorder(page)
    await expect.poll(() => envois.length).toBe(1)
  })

  test('la mascotte ne recouvre pas les réponses', async ({ page, baseURL }) => {
    for (const taille of [{ width: 1512, height: 768 }, { width: 768, height: 1024 }]) {
      await page.setViewportSize(taille)
      await ouvrirChat(page, baseURL)
      if (await page.getByRole('button', { name: 'Commencer la conversation' }).count()) await accorder(page)
      await saisie(page).fill('Je dors mal')
      await saisie(page).press('Enter')
      const reponse = await page.locator('.markdown-content').last().boundingBox()
      const mascotte = await page.getByTestId('mascotte-conversation').boundingBox()
      expect(reponse!.x + reponse!.width).toBeLessThanOrEqual(mascotte!.x + 25)
    }
  })
})
