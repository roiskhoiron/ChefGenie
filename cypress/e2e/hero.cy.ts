describe("Hero Section", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("displays the main heading", () => {
    cy.contains("Your AI Kitchen Companion is Here.").should("be.visible");
  });

  it("has a functional download button", () => {
    cy.contains("Download Now").should("have.attr", "href", "#download");
  });

  it("has a functional learn more button", () => {
    cy.contains("Learn More").should("have.attr", "href", "#features");
  });
});
