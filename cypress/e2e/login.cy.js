const VALID_EMAIL = 'test@example.com'
const VALID_PASSWORD = 'Test@1234'
const INVALID_EMAIL = 'notanemail'
const INVALID_PASSWORD = 'weak'

describe('Login Form', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  // a) Başarılı senaryo
  describe('Başarılı form doldurulduğunda', () => {
    it('submit edebiliyorum ve success sayfasını açabiliyorum', () => {
      cy.get('[data-testid="email-input"]').type(VALID_EMAIL)
      cy.get('[data-testid="password-input"]').type(VALID_PASSWORD)
      cy.get('[data-testid="terms-checkbox"]').check()

      cy.get('[data-testid="submit-button"]').should('not.be.disabled')
      cy.get('[data-testid="submit-button"]').click()

      cy.url().should('include', '/success')
      cy.contains('Giriş Başarılı!')
    })
  })

  // b) Hatalı durumlar
  describe('Hatalı durumlarda', () => {
    it('sadece email yanlış girildiğinde ekranda 1 hata mesajı var, doğru hata mesajı gösteriliyor ve buton disabled kalıyor', () => {
      cy.get('[data-testid="email-input"]').type(INVALID_EMAIL).blur()
      cy.get('[data-testid="password-input"]').type(VALID_PASSWORD).blur()
      cy.get('[data-testid="terms-checkbox"]').check()

      cy.get('.error').should('have.length', 1)
      cy.get('[data-testid="email-error"]').should('contain', 'Geçerli bir email adresi giriniz.')
      cy.get('[data-testid="submit-button"]').should('be.disabled')
    })

    it('email ve password yanlış girildiğinde ekranda 2 hata mesajı var ve password hata mesajı görünüyor', () => {
      cy.get('[data-testid="email-input"]').type(INVALID_EMAIL).blur()
      cy.get('[data-testid="password-input"]').type(INVALID_PASSWORD).blur()
      cy.get('[data-testid="terms-checkbox"]').check()

      cy.get('.error').should('have.length', 2)
      cy.get('[data-testid="password-error"]').should(
        'contain',
        'Şifre en az 8 karakter, büyük/küçük harf, rakam ve özel karakter içermelidir.'
      )
      cy.get('[data-testid="submit-button"]').should('be.disabled')
    })

    it('email ve password doğru ama şartlar kabul edilmediğinde buton disabled kalıyor', () => {
      cy.get('[data-testid="email-input"]').type(VALID_EMAIL)
      cy.get('[data-testid="password-input"]').type(VALID_PASSWORD)

      cy.get('[data-testid="submit-button"]').should('be.disabled')
    })
  })
})
