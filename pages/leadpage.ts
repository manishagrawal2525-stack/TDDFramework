import { expect } from "@playwright/test";

export class LeadPage {

    inputLastname = '//input[@name ="lastname"]';
    inputCompany = '//input[@name ="company"]';
    loginButton = '(//input[@name ="button"])[1]';
    labelLastNName = "//td[text()='Last Name:']/following::td[1]";
    labelCompany = "//td[text()='Company:']/following::td[1]";
    page: any;

    constructor (page:any) {
        this.page = page;
    }

    async verifyLastname(lastname: string) {
        await expect(await this.page.locator(this.labelLastNName)).toHaveText(lastname);
    }
    async verifyCompany(company: string) {
        await expect(await this.page.locator(this.labelCompany)).toHaveText(company);
    }

    async createLeadWihMandatoryFields(lastname: string, company: string) {
        await this.page.locator(this.inputLastname).fill(lastname);
        await this.page.locator(this.inputCompany).fill(company);
        await this.page.locator(this.loginButton).click();
    }

}