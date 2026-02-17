// This test ensures user details page works with localStorage
describe("User Details", () => {

  // Positive: clicking view user opens details page
  it("opens user details page", () => {
    cy.visit("/dashboard");
    cy.get(".actions").first().click();  // click 3 dots
    cy.contains("View User").click();  // click view users
    cy.url().should("include", "/users/details");  // confirm page
  });

  // Negative: no user in storage should redirect
  it("redirects when no user in storage", () => {
    cy.clearLocalStorage();   // remove saved user from local storage
    cy.visit("/users/details");
    cy.url().should("include", "/dashboard");   // should redirect back to dashboard 
  });

});
