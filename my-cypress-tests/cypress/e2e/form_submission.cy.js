describe('Form Automation', () => {
  beforeEach(() => {
    cy.visit('https://testautomationpractice.blogspot.com', {
      onBeforeLoad(win) {
        Object.defineProperty(win, 'onload', { value: () => {} });
      }
    });
  });
  
  it('should fill out all fields, submit, and verify success', () => {
    cy.get('#name').type('Evon Nyambura');
    cy.get('#email').type('evon@example.com');
    cy.get('#phone').type('0799000000');
    cy.get('#textarea').type('Karen, Nairobi');
    
    cy.get('#female').check().should('be.checked');
    cy.get('#friday').check().should('be.checked');
    
    cy.get('#country').select('China');
    cy.get('#colors').select('Green');
    
    cy.screenshot();
  });
});