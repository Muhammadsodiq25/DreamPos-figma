import logo from "../../assets/logo.png"
import background from '../../assets/signin-background.png'
import { DATA } from "../../data/Forgotpass"
import { Link, useNavigate } from "react-router-dom"

const ForgotPassword = () => {
    const navigate = useNavigate();
    const handleSubmit = (e) => {
          e.preventDefault();
          if(document.getElementById('forgotpassInput').value !== "") {
            navigate('/');
          }
    }

  return (
    <div className='signin' style={{backgroundImage:`url('${background}')`, backgroundRepeat:'no-repeat', backgroundPosition:'center', backgroundSize:'cover'}}>
      <img src={logo} className="signin--logo" alt="" />
      <div className="signin__cont">
        <h3>{DATA.title}</h3>
        <p>{DATA.subtitle}</p>
        <form>
          <label htmlFor="email">Email Address <span>*</span></label>
          <input type="email" id="forgotpassInput" placeholder="Your Email..." required/>
          <button type="submit" onClick={handleSubmit}>
            Submit
          </button>
        </form>

        <p style={{textAlign:'center', width:'100%', color:'#646B72', fontWeight:'500', fontSize:'16px'}}>Return to <Link to="/"><span style={{color:'black'}}>Login</span></Link></p>
      </div>
      <p style={{fontWeight:'400', fontSize:'14px', color:'#212B36'}}>Copyrights © 2025 - DreamsPOS </p>
    </div>
  )
}

export default ForgotPassword
