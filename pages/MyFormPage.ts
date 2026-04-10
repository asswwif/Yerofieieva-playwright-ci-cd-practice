import { type Locator, type Page } from '@playwright/test'

export class MyFormPage {
    readonly page: Page
    readonly registerTab: Locator
    readonly nameInput: Locator
    readonly emailInput: Locator
    readonly passwordInput: Locator
    readonly consentCheckbox: Locator
    readonly submitButton: Locator
    readonly acceptCookiesButton: Locator
    readonly successMessage: Locator

    constructor(page: Page) {
        this.page = page
        this.registerTab = page.getByRole('button', { name: 'У мене немає акаунта' })
        this.nameInput = page.getByLabel("Ім'я")
        this.emailInput = page.getByLabel('Адреса e-mail *')
        this.passwordInput = page.getByLabel('Пароль *')
        this.consentCheckbox = page.locator('label').filter({ hasText: 'Даю згоду на отримання від MODIVO.COM S.A.' })
        this.submitButton = page.locator('button:has-text("Створити акаунт")')
        this.acceptCookiesButton = page.getByRole('button', { name: 'Згода' })
        this.successMessage = page.getByText('Успішна реєстрація')
    }

    async goto() {
        await this.page.goto('https://modivo.ua/register')
        if (await this.acceptCookiesButton.isVisible()) {
            await this.acceptCookiesButton.click()
        }
        await this.registerTab.click()
    }

    async selectGender(gender: 'Жінка' | 'Чоловік' | 'Дитина') {
        const genderButton = this.page.locator(`button:has-text("${gender}")`)
        await genderButton.scrollIntoViewIfNeeded()
        await genderButton.click()
    }

    async register(name: string, email: string, pass: string, gender: 'Жінка' | 'Чоловік' | 'Дитина') {
        await this.nameInput.fill(name)
        await this.emailInput.fill(email)
        await this.passwordInput.fill(pass)
        await this.selectGender(gender)
        await this.consentCheckbox.click()
        await this.submitButton.click()
    }
}