const { BasePage } = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.locator('h1');
  }

  async openHomePage() {
    await this.goto('https://example.com');
  }

  async verifyHeading(text) {
    await this.waitForSelector('h1');
    const headingText = await this.getText('h1');
    return headingText.includes(text);
  }
}

module.exports = { HomePage };
