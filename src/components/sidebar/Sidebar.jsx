import { Link, Route, Routes } from "react-router-dom"
import logo from "../../assets/logo.png"
import { links } from "../../data/Sidebar"
import "./Sidebar.css"

const Sidebar = () => {

  const user = JSON.parse(localStorage.getItem('user'))

  if(!user) {
    return null
  }
  return (
    <div style={{width:'18%', alignItems:'start'}}>
            <div className="sidebar">
        <img src={logo} alt="Logo"/>
        <nav className="navbar">
          <ul className="nav__links">
            {
              links.map((item, index) => (
                <li className="sidebar--link" key={index}>
                  <p>{item.title}</p>
                  <ul className="sidebar--link--link">
                    {
                      item.links.map((link, linkIndex) => (
                        <li key={linkIndex} className="sidebar__link"> 
                          <Link to={link.to} style={{color:'#212B36', display:'flex', gap:'10px', alignItems:'center'}}>
                          <img src={link.icon} alt={link.text} />
                          <span>{link.text}</span>
                          </Link>
                        </li>
                      ))
                    }
                  </ul>
                  <hr style={{width:'100%'}}/>
                </li>
              ))
            }
          </ul>
        </nav>
      </div>
    </div>
  )
}

export default Sidebar
