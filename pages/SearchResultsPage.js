export class SearchResultsPage {
  constructor(page) {
    this.page = page;
    // Updated product selector: works for both grid and list views
    this.productCards = page.locator('a[href*="/products/"], div[data-qa-locator="product-item"] a, .info--ifj7U a');
  }

  async waitForResults() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForTimeout(4000); // let dynamic content load
    console.log('Step 3 Passed: Search results loaded.');
  }

  async applyBrand(brandName) {
    await this.page.getByText(brandName, { exact: false }).first().click();
    await this.page.waitForLoadState('domcontentloaded');
    console.log(`Step 4 Passed: Brand "${brandName}" filter applied.`);
  }

  async applyPriceRange(min, max) {
    await this.page.locator('input[placeholder="Min"], input[aria-label="Minimum Price"]').fill(String(min));
    const maxInput = this.page.locator('input[placeholder="Max"], input[aria-label="Maximum Price"]');
    await maxInput.fill(String(max));
    await maxInput.press('Enter');
    await this.page.waitForTimeout(4000);
    console.log(`Step 5 Passed: Price range ${min}-${max} applied.`);
  }

  async countProducts() {
    await this.page.waitForTimeout(5000);
    const count = await this.productCards.count();
    console.log(`Step 6: Total products found = ${count}`);
    return count;
  }

  async openFirstProduct() {
    const count = await this.productCards.count();
    if (count === 0) {
      throw new Error('No products found to open.');
    }
    await this.productCards.first().click();
    await this.page.waitForLoadState('domcontentloaded');
    console.log('Step 7 Passed: First product opened.');
  }
}
