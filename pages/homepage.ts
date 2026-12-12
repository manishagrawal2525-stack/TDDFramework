import { expect } from "@playwright/test";

export class HomePage {

    page:any;
    linkNewLead = "//a[text()='New Lead']";
    constructor (page:any) {
        this.page = page;
    }
    async navigateToNewLeadPage() {
        await this.page.locator(this.linkNewLead).click();

    }

    async verifyLogout() {
        await expect(await this.page.locator("//a[text()='Logout']")).toBeVisible(); 

    }

}   