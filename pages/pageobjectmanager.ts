// pages/PageManager.ts
import { Page } from '@playwright/test';
import { LoginPage } from './loginpages';
import { HomePage } from './homepage';
import { LeadPage } from './leadpage';

export class PageManager {
  private readonly page: Page;
  private loginPage?: LoginPage;
  private homePage?: HomePage;
  private leadPage?: LeadPage;

  constructor(page: Page) {
    this.page = page;
  }

  get login(): LoginPage {
    this.loginPage ??= new LoginPage(this.page);
    return this.loginPage;
  }

  get home(): HomePage {
    this.homePage ??= new HomePage(this.page);
    return this.homePage;
  }

  get lead(): LeadPage {
    this.leadPage ??= new LeadPage(this.page);
    return this.leadPage;
  }
}