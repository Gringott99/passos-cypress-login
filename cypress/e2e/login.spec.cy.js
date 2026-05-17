describe('Orange HRM Test', () => {

  const selectorsList = {
    usernameField: "[name='username']",
    passwordField: "[name='password']",
    loginbutton: "[type='submit']",
    sectionTitleTopBar: '.oxd-topbar-body',
    dashboardGrid: ".orangehrm-dashboard-grid",
    wrongCredentialAlert: "[role='alert']" 
  }

  const userData = {
    userSuccess: {
      username: 'Admin',
      password: 'admin123'
    },
    userFail: {
      username: 'test',
      password: 'test'
    }
  }

  it('Login - Success', () => {
    cy.visit('/auth/login') // A baseUrl completa já está no config, aqui fica curto!
    cy.get(selectorsList.usernameField).type(userData.userSuccess.username)
    cy.get(selectorsList.passwordField).type(userData.userSuccess.password)
    cy.get(selectorsList.loginbutton).click()
    
    // Validações de sucesso
    cy.location('pathname').should('equal', '/web/index.php/dashboard/index')
    cy.get(selectorsList.dashboardGrid).should('be.visible')
  })

  it('Login - Fail', () => {
    cy.visit('/auth/login') 
    cy.get(selectorsList.usernameField).type(userData.userFail.username)
    cy.get(selectorsList.passwordField).type(userData.userFail.password)
    cy.get(selectorsList.loginbutton).click()
    
    // Validação de falha
    cy.get(selectorsList.wrongCredentialAlert).should('be.visible')
  })

})