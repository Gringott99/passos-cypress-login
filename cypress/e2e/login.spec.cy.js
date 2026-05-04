describe('Orange HRM tests', () => {
  it('Login-Success', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="username"]') .type('Admin')
    cy.get('[name="password"]') .type('admin123')
    cy.get('.oxd-button')
  })
})

describe('Orange HRM tests', () => {
  it('Login-Fail', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="username"]') .type('Admin')
    cy.get('[name="password"]') .type('admin1234')
    cy.get('.oxd-button')
  })
})