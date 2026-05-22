// This is the cypress/support/e2e.js file.
// It will run before every spec file.

Cypress.Commands.add('loginToStorefront', () => {
  cy.session('shopify-session', () => {
    cy.visit('/');
    cy.get('#password').type(Cypress.env('store_password'));
    cy.get('button[type="submit"]').click();
    // Verify that we successfully bypassed the password screen
    cy.url().should('not.include', '/password');
  });
});

// Run login before every test case to ensure we can access the store pages
beforeEach(() => {
  cy.loginToStorefront();
});
