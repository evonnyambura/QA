describe('Amazon Text Verification Test', () => {
    it('Visits Amazon and checks for the word Amazon', () => {
        cy.visit('https://amazon.com')
        cy.get('#twotabsearchtextbox').type('laptop{enter}')
        cy.contains('Amazon', { matchCase: false }).should('be.visible')
    })
})