// This test checks both successful and failed login behavior
describe("Login Page", () => {

  // Positive scenario: correct login should go to dashboard
  it("logs in successfully", () => {
    cy.visit("/");                     // open login page
    cy.get('input[type="email"]').type("test@gmail.com");   // type email
    cy.get('input[type="password"]').type("123456");        // type password
    cy.contains("Login").click();      // click login button
    cy.url().should("include", "/dashboard");   // confirm redirect to dashboard page
  });

  // Negative scenario: empty fields should show error
  it("shows error for empty fields", () => {
    cy.visit("/");
    cy.contains("Login").click();      // click without filling the email field
    cy.contains("Email cannot be empty");           // expect error message
  });

});
