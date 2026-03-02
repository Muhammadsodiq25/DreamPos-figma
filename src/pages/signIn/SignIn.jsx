import "./SignIn.css"
import logo from "../../assets/logo.png"
import background from '../../assets/signin-background.png'
import { DATA } from "../../data/SignIn"
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"

const SignIn = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setUser((prev) => ({ ...prev, [name]: value }));
    }

    const handleSubmit = () => {

        localStorage.setItem("user", JSON.stringify(user));
        if (user.email && user.password) {
            navigate('/home');
        } else {
            alert("Please Provide Credentials")
        }

    }

  return (
    <div className='signin' style={{backgroundImage:`url('${background}')`, backgroundRepeat:'no-repeat', backgroundPosition:'center', backgroundSize:'cover'}}>
      <img src={logo} className="signin--logo" alt="" />
      <div className="signin__cont">
        <h3>{DATA.title}</h3>
        <p>{DATA.subtitle}</p>
        <form>
                    <label htmlFor="email">Name <span>*</span></label>
          <input onChange={() => handleChange(event)} name="name" type="email" placeholder="Your Email..." required/>
          <label htmlFor="email">Email <span>*</span></label>
          <input onChange={() => handleChange(event)} name="email" type="email" placeholder="Your Email..." required/>
          <label htmlFor="password">Password <span>*</span></label>
          <input onChange={() => handleChange(event)} name="password" type="password" placeholder="Your Password..." required/>
          <button type="submit" onClick={handleSubmit}>
            Sign In
          </button>
        </form>
        <Link className="forgotpass" to="/forgot_password">{DATA.forgotPass}</Link>
        <div className="signin__reg">
          <p>{DATA.register}</p>
          <Link className="signin__reg--link" to="/register">
          <span>{DATA.registerLink}</span>
          </Link>
        </div>
        <p className="signin--or">-- OR --</p>
        <div className="singin__type">
          {
            DATA.signinTypes.map((cart,index) => {
              return <button className="singin__type__cart" style={{backgroundColor:`${cart.bg}`, border:`${cart.border}`}} key={index}>
                <img src={cart.icon} alt="" />
              </button>
            })
          }
        </div>
      </div>
      <p style={{fontWeight:'400', fontSize:'14px', color:'#212B36'}}>Copyrights © 2025 - DreamsPOS </p>
    </div>
  )
}

export default SignIn
