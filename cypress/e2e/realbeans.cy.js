describe('RealBeans E2E Test Suite', () => {

  // Test Case 1: Homepage intro text and product list
  it('1. Verifies homepage intro text and product list appear correctly', () => {
    cy.visit('/');
    
    // Verify intro text is present on the page
    cy.get('body').should('contain.text', 'Since 1801, RealBeans');

    // Verify both products are displayed on the homepage (scoped to main to avoid hidden zoom-out overlay)
    cy.get('main').contains('Roasted coffee beans 5kg').should('be.visible');
    cy.get('main').contains('Blended coffee 5kg').should('be.visible');
  });

  // Test Case 2: About page history paragraph
  it('2. Verifies the About page contains the correct history paragraph', () => {
    cy.visit('/pages/about');

    // Verify the page title
    cy.get('h1').should('contain.text', 'About');

    // Verify history paragraph is visible
    cy.contains("From a small Antwerp grocery to a European coffee staple, RealBeans honors tradition while innovating for the future. Our beans are roasted in-house, shipped from Antwerp or Stockholm, and loved across the continent.")
      .should('be.visible');
  });

  // Test Case 3: Product catalog shows the correct items
  it('3. Verifies the product catalog page shows the correct items', () => {
    cy.visit('/collections/all');

    // Verify both items are visible in the catalog (scoped to main content area)
    cy.get('main').contains('Roasted coffee beans 5kg').should('be.visible');
    cy.get('main').contains('Blended coffee 5kg').should('be.visible');
  });

  // Test Case 4: Sorting products by price actually changes their order
  it('4. Verifies product sorting by price changes the order', () => {
    cy.visit('/collections/all');

    // 1. Sort by Price: Low to High (price-ascending) using the custom radio inputs
    cy.get('input[type="radio"][name="sort_by"][value="price-ascending"]').first().check({ force: true });
    
    // Verify URL reflects sorting
    cy.url().should('include', 'sort_by=price-ascending');
    
    // Verify Roasted coffee beans ($40.00) is first, Blended coffee ($55.00) is second
    cy.get('a[ref="productTitleLink"] p').eq(0).should('contain', 'Roasted coffee beans 5kg');
    cy.get('a[ref="productTitleLink"] p').eq(1).should('contain', 'Blended coffee 5kg');

    // 2. Sort by Price: High to Low (price-descending) using the custom radio inputs
    cy.get('input[type="radio"][name="sort_by"][value="price-descending"]').first().check({ force: true });
    
    // Verify URL reflects sorting
    cy.url().should('include', 'sort_by=price-descending');
    
    // Verify Blended coffee ($55.00) is first, Roasted coffee beans ($40.00) is second
    cy.get('a[ref="productTitleLink"] p').eq(0).should('contain', 'Blended coffee 5kg');
    cy.get('a[ref="productTitleLink"] p').eq(1).should('contain', 'Roasted coffee beans 5kg');
  });

  // Test Case 5: Product detail pages show descriptions, prices, variants, and image sources
  it('5. Verifies product detail pages show right descriptions, prices, variants, and image sources', () => {
    // --- Test Roasted Coffee Beans 5kg ---
    cy.visit('/products/roasted-coffee-beans-5kg');

    // Verify name and description
    cy.get('h1').should('contain.text', 'Roasted coffee beans 5kg');
    cy.contains('Our best and sustainable real roasted beans.').should('be.visible');

    // Verify main product image exists and has correct name in src
    cy.get('.product-media__image[alt="Roasted coffee beans 5kg"]')
      .first()
      .should('have.attr', 'src')
      .and('include', 'RealBeansRoastedBag');

    // Verify variant prices update dynamically when checked
    // Robusta ($40.00)
    cy.get('input[type="radio"][value="Robusta"]').check({ force: true });
    cy.get('.price').should('contain', '$40.00');

    // Excelsa ($50.00)
    cy.get('input[type="radio"][value="Excelsa"]').check({ force: true });
    cy.get('.price').should('contain', '$50.00');

    // Arabica ($55.00)
    cy.get('input[type="radio"][value="Arabica"]').check({ force: true });
    cy.get('.price').should('contain', '$55.00');

    // Liberica ($55.00)
    cy.get('input[type="radio"][value="Liberica"]').check({ force: true });
    cy.get('.price').should('contain', '$55.00');

    // --- Test Blended Coffee 5kg ---
    cy.visit('/products/blended-coffee-5kg');

    // Verify name and description
    cy.get('h1').should('contain.text', 'Blended coffee 5kg');
    cy.contains('RealBeans coffee, ready to brew.').should('be.visible');

    // Verify main product image exists and has correct name in src
    cy.get('.product-media__image[alt="Blended coffee 5kg"]')
      .first()
      .should('have.attr', 'src')
      .and('include', 'RealBeansBlendBag');

    // Verify variant prices update dynamically when checked
    // Robusta ($55.00)
    cy.get('input[type="radio"][value="Robusta"]').check({ force: true });
    cy.get('.price').should('contain', '$55.00');

    // Excelsa ($60.00)
    cy.get('input[type="radio"][value="Excelsa"]').check({ force: true });
    cy.get('.price').should('contain', '$60.00');

    // Arabica ($60.00)
    cy.get('input[type="radio"][value="Arabica"]').check({ force: true });
    cy.get('.price').should('contain', '$60.00');

    // Liberica ($65.00)
    cy.get('input[type="radio"][value="Liberica"]').check({ force: true });
    cy.get('.price').should('contain', '$65.00');
  });

});
