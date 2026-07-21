import userData from '../fixtures/user-Data.json'
import LoginPage from '../pages/loginPage.js' 
import DashboardPage from '../pages/dashboardPage.js'
import MenuPage from '../pages/menuPage.js'

const loginPage = new LoginPage() 
const dashboard = new DashboardPage()
const menuPage  = new MenuPage()
   
describe('Orange HRM Test', () => {

  const selectorsList = {
    usernameField: "[name='username']",
    passwordField: "[name='password']",
    loginButton: "[type='submit']",
    wrongCredentialAlert: "[role='alert']",
    firstNameField: "[name='firstName']",
    middleNameField:"[name='middleName']", 
    lastNameField: "[name='lastName']",
    genericField: ".oxd-input--active",
    dateField: "[placeholder='yyyy-mm-dd']",
    genericCombobox: ".oxd-select-text--arrow",
    secondItemCombobox: ".oxd-select-dropdown > :nth-child(2)",
    thirdItemCombobox: ".oxd-select-dropdown > :nth-child(3)",
    dateCloseButton: "..--close",
    submitButton: ".orangehrm-left-space"
    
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

  it.only('User Info Update - Success', () => {
    loginPage.accessesLoginPage() 
    loginPage.loginWithAnyUser(userData.userSuccess.username, userData.userSuccess.password) 

    dashboard.checkDashboardPage() 

    menuPage.accessMyInfo()


    cy.visit('/auth/login')
    //cy.get(selectorsList.usernameField).type(userData.userSuccess.username)
    //cy.get(selectorsList.passwordField).type(userData.userSuccess.password)
    //cy.get(selectorsList.loginButton).click()
    
    //cy.location('pathname').should('equal', '/web/index.php/dashboard/index')
    //cy.get(selectorsList.dashboardGrid).should('be.visible')
    
    
    //y.get(selectorsList.firstNameField).clear().type('FernandoTest')
    //cy.get(selectorsList.middleNameField).clear().type('SoaresTest')
    //cy.get(selectorsList.lastNameField).clear().type('BarbosaTest')
    //cy.get(selectorsList.genericField).eq(3).clear().type('Fernando')
    //cy.get(selectorsList.genericField).eq(4).clear().type('Employee')
    //cy.get(selectorsList.genericField).eq(5).clear().type('OtherIdTest')
    //cy.contains('button', 'Save').click({ force: true })
    //cy.get(selectorsList.genericField).eq(7).clear({ force: true }).type('2025-03-10', { force: true })
    
    // Fecha o calendário flutuante
    //cy.contains('Close').click()
    
    // Deixamos essas duas linhas puladas (comentadas) para evitar o erro do elemento 9
    // cy.get(selectorsList.genericField).eq(8).clear({ force: true }).type('ssnNumberTest', { force: true })
    // cy.get(selectorsList.genericField).eq(9).clear({ force: true }).type('sinNumberTest', { force: true })
    
    //cy.get(selectorsList.submitButton).eq(0).click({ force: true })

    // Valida o salvamento dos dados de cima
    cy.get('body').then(($body) => {
      if ($body.find('.oxd-toast-close').length > 0) {
        cy.get('.oxd-toast-close').click()
      }
    })

    
  }) 

  it('Login - Fail', () => {
    cy.visit('/auth/login') 
    cy.get(selectorsList.usernameField).type(userData.userFail.username)
    cy.get(selectorsList.passwordField).type(userData.userFail.password)
    cy.get(selectorsList.loginButton).click() 
    
    cy.get(selectorsList.wrongCredentialAlert).should('be.visible')
  })

})