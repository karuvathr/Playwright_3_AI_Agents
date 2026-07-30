import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  readonly inventoryTitle;
  readonly firstProductLink;

  constructor(page: Page) {
    super(page);
    this.inventoryTitle = page.getByText('Products');
    this.firstProductLink = page.locator('[data-test="item-4-title-link"]');
  }

  async goto(): Promise<void> {
    await this.page.goto('https://www.saucedemo.com/inventory.html');
  }
}
