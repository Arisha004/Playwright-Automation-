export class ProductPage {
  constructor(page) {
    this.page = page;
    this.freeShippingLabel = page.getByText(/free (shipping|delivery)/i);
    this.outOfStockLabel = page.getByText(/out of stock|sold out/i);
  }

  async hasFreeShipping() {
    try {
      return (await this.freeShippingLabel.count()) > 0;
    } catch {
      return false;
    }
  }

  async isOutOfStock() {
    try {
      return (await this.outOfStockLabel.count()) > 0;
    } catch {
      return false;
    }
  }
}
