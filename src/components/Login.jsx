import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&._\-])[A-Za-z\d@$!%*?&._\-]{8,}$/

export default function Login() {
  const navigate = useNavigate()
  const [values, setValues] = useState({ email: '', password: '', terms: false })
  const [touched, setTouched] = useState({ email: false, password: false })

  const emailError = touched.email && !EMAIL_REGEX.test(values.email)
    ? 'Geçerli bir email adresi giriniz.'
    : ''
  const passwordError = touched.password && !PASSWORD_REGEX.test(values.password)
    ? 'Şifre en az 8 karakter, büyük/küçük harf, rakam ve özel karakter içermelidir.'
    : ''

  const isValid =
    EMAIL_REGEX.test(values.email) &&
    PASSWORD_REGEX.test(values.password) &&
    values.terms

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setValues(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  function handleBlur(e) {
    const { name } = e.target
    setTouched(prev => ({ ...prev, [name]: true }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (isValid) navigate('/success')
  }

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h1>Giriş Yap</h1>
        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="ornek@email.com"
              data-testid="email-input"
            />
            {emailError && (
              <span className="error" data-testid="email-error">{emailError}</span>
            )}
          </div>

          <div className="field">
            <label htmlFor="password">Şifre</label>
            <input
              id="password"
              name="password"
              type="password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="••••••••"
              data-testid="password-input"
            />
            {passwordError && (
              <span className="error" data-testid="password-error">{passwordError}</span>
            )}
          </div>

          <div className="field field--checkbox">
            <label>
              <input
                name="terms"
                type="checkbox"
                checked={values.terms}
                onChange={handleChange}
                data-testid="terms-checkbox"
              />
              Kullanım şartlarını kabul ediyorum
            </label>
          </div>

          <button
            type="submit"
            disabled={!isValid}
            data-testid="submit-button"
          >
            Giriş Yap
          </button>
        </form>
      </div>
    </div>
  )
}
