import './style.css'
const LoginForm = () => {

    return(
        <div className="login-form">
            <img width="250px" src="https://b2b.kappa-tr.com/assets/img/logo2.png"/>
            <input className='form-input' placeholder="Kullanıcı Adı"></input>
            <input className='form-input' placeholder="Şifre"></input>
            <button className='login-button'>Giriş Yap</button>
        </div>
    ) 
}

export default LoginForm
