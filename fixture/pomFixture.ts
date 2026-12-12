// fixtures/pomFixture.ts
import { test as base } from '@playwright/test';
import { PageManager } from '../pages/pageobjectmanager';

type PomFixture = {
  pom: PageManager;
};

export const test = base.extend<PomFixture>({
  pom: async ({ page }, use) => {
    const pom = new PageManager(page);
    await use(pom);
    // Optional post-test cleanup/teardown hook runs here
  },
});

export { expect } from '@playwright/test';