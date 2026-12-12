import { expect } from "@playwright/test";

export class LoginPage {

    inputUsername = '//input[@name ="user_name"]';
    inputPassword = '//input[@name ="user_password"]';
    loginButton = '//input[@name ="Login"]';
    errorMsg = "//*[contains(text(), 'You must specify a valid username and password.')]";
    imgLogo = '//img[@src="include/images/vtiger-crm.gif"]';
    title = 'vtiger CRM - Commercial Open Source CRM';
    
    page:any;

    constructor (page:any) {
        this.page = page;
    }

    async navigateToLoginPage() {
        await this.page.goto('/');
    }

    async login(username: string, password: string) {
        await this.page.locator(this.inputUsername).fill(username);
        await this.page.locator(this.inputPassword).fill(password);
        await this.page.locator(this.loginButton).click();
    }

    async verifyLogo() {
        await expect(this.page.locator(this.imgLogo)).toBeVisible();
    }
    async verifyTitle() {
        await expect(await this.page).toHaveTitle(this.title);
    }

    async verifyErrorMsg () {
        await expect(this.page.locator(this.errorMsg)).toBeVisible();
    }

    async verifyErrorMessage (): Promise<boolean> {
        return await this.page.locator(this.errorMsg);
    }

}