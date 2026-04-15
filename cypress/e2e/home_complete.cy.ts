describe('ChefGenie Homepage Complete', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  describe('Navigation', () => {
    it('has all navigation links in the header', () => {
      cy.get('header').within(() => {
        cy.contains('Features').should('have.attr', 'href', '#features');
        cy.contains('About').should('have.attr', 'href', '#about');
        cy.contains('Contact').should('have.attr', 'href', '#contact');
        cy.contains('Download Now').should('have.attr', 'href', '#download');
      });
    });

    it('can navigate to sections using header links', () => {
      cy.contains('header a', 'Features').click();
      cy.url().should('include', '#features');
      cy.get('#features').should('be.visible');

      cy.contains('header a', 'About').click();
      cy.url().should('include', '#about');
      cy.get('#about').should('be.visible');

      cy.contains('header a', 'Contact').click();
      cy.url().should('include', '#contact');
      cy.get('#contact').should('be.visible');
    });
  });

  describe('Features Section', () => {
    it('displays the features section with cards', () => {
      cy.get('#features').scrollIntoView();
      cy.contains('Everything you need for a Smarter Kitchen').should('be.visible');
      cy.get('#features').within(() => {
        cy.contains('AI Recipe Generation').should('be.visible');
        cy.contains('Smart Ingredient Substitution').should('be.visible');
        cy.contains('Step-by-Step Guidance').should('be.visible');
        cy.contains('Kitchen Inventory').should('be.visible');
      });
    });
  });

  describe('About Section', () => {
    it('displays the about section with mission and stats', () => {
      cy.get('#about').scrollIntoView();
      cy.contains('Our Mission to Empower Home Chefs').should('be.visible');
      cy.get('#about').within(() => {
        cy.contains('5M+').should('be.visible');
        cy.contains('100k+').should('be.visible');
      });
    });
  });

  describe('Testimonials Section', () => {
    it('displays user testimonials', () => {
      cy.contains('Loved by Home Chefs everywhere').scrollIntoView().should('be.visible');
      cy.get('section').contains('Sarah J.').should('be.visible');
      cy.get('section').contains('Mark T.').should('be.visible');
    });
  });

  describe('Newsletter Section', () => {
    it('submits the newsletter form successfully', () => {
      cy.contains('Stay updated with ChefGenie').scrollIntoView().should('be.visible');
      cy.get('input[placeholder="Enter your email"]').type('subscriber@example.com');
      cy.contains('button', 'Subscribe').click();
      cy.contains('Thanks for subscribing!').should('be.visible', { timeout: 10000 });
    });
  });

  describe('Footer', () => {
    it('contains legal links and social placeholders', () => {
      cy.get('footer').scrollIntoView().within(() => {
        cy.contains('Privacy Policy').should('have.attr', 'href', '/privacy');
        cy.contains('Terms of Service').should('have.attr', 'href', '/terms');
        cy.contains('Twitter').should('be.visible');
        cy.contains('Instagram').should('be.visible');
      });
    });

    it('can navigate to legal pages', () => {
      cy.get('footer').within(() => {
        cy.contains('Privacy Policy').click();
      });
      cy.url().should('include', '/privacy');
      cy.contains('Privacy Policy').should('be.visible');
      
      cy.visit('/');
      
      cy.get('footer').within(() => {
        cy.contains('Terms of Service').click();
      });
      cy.url().should('include', '/terms');
      cy.contains('Terms of Service').should('be.visible');
    });
  });
});
