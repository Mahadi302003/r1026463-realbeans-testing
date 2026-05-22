const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    projectId: 'ae2au1',
    baseUrl: 'https://r1026463-realbeans.myshopify.com',
    supportFile: 'cypress/support/e2e.js',
    viewportWidth: 1280,
    viewportHeight: 720,
    screenshotOnRunFailure: true,
    video: false
  },
  env: {
    store_password: 'coffees'
  }
});
