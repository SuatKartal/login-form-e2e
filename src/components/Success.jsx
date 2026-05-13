import { useNavigate } from 'react-router-dom'

export default function Success() {
  const navigate = useNavigate()

  return (
    <div className="success-wrapper">
      <div className="success-card">
        <div className="success-icon">✓</div>
        <h1>Giriş Başarılı!</h1>
        <p>Hoş geldiniz. Hesabınıza başarıyla giriş yaptınız.</p>
        <button onClick={() => navigate('/')} data-testid="back-button">
          Geri Dön
        </button>
      </div>
    </div>
  )
}
