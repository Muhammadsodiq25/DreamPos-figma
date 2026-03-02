import "./Header.css"
import headersearchicon from "../../assets/header-search-icon.png"
import headerUserImg from "../../assets/header-user-img.png"
import { Link } from "react-router-dom"
import { useEffect, useState } from "react"

const Header = () => {
    const [userData, setUserData] = useState(null)
  
    useEffect(() => {
      const user = localStorage.getItem("user")
      if (user) {
        setUserData(JSON.parse(user))
      }
    }, [])
  return (
    <div className="header" style={{display:`${userData ? '' : 'none'}`}}>
      <div className="header__search">
        <input type="text" placeholder="Search"/>
        <img src={headersearchicon} alt="" />
      </div>
      <div className="header__right">
              <div className="header__btns">
        <button className="header__btns--btn1">Freshmart</button>
        <button className="header__btns--btn2">Add New</button>
        <button className="header__btns--btn3">POS</button>
      </div>

      <Link to="/profile" className="header__user">
        <img src={headerUserImg} alt="" />
      </Link>
      </div>
    </div>
  )
}

export default Header
