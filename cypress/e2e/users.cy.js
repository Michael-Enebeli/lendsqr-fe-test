// This test validates users list, filter and pagination
describe("Users Dashboard", () => {

  // Positive: users should load from API
  it("loads users table", () => {
    cy.visit("/dashboard");
    cy.get(".table-row").should("have.length.at.least", 1);   // table must have data
  });

  // Negative: filter with wrong data shows no user
  it("shows no user found message", () => {
    cy.visit("/dashboard");
    cy.get('input[name="username"]').type("unknownuser");   // enter fake name
    cy.contains("Filter").click();   // apply filter
    cy.contains("No user found for this filter");   // expect no user with appropraite error message
  });

});
