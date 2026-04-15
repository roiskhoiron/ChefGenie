describe('Downloads Section', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('displays the download section heading', () => {
    cy.get('#download').scrollIntoView().within(() => {
      cy.contains('Ready to transform your kitchen?').should('be.visible');
    });
  });

  it('contains App Store and Google Play links', () => {
    cy.get('#download').scrollIntoView().within(() => {
      cy.get('a[href*="apps.apple.com"]').should('be.visible');
      cy.get('a[href*="play.google.com"]').should('be.visible');
    });
  });
});

describe('Contact Form', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('submits the contact form successfully', () => {
    cy.get('#contact').scrollIntoView().within(() => {
      cy.get('input[name="name"]').type('Test User');
      cy.get('input[name="email"]').type('test@example.com');
      cy.get('textarea[name="message"]').type('This is a test message.');
      cy.get('button[type="submit"]').click();
      cy.contains('Message Sent!').should('be.visible', { timeout: 10000 });
    });
  });
});
