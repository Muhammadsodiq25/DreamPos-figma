import { useState } from "react"
import { useNavigate } from "react-router-dom"
import headerUserImg from "../../assets/header-user-img.png"
import "./Profile.css"

const Profile = () => {

    const navigate = useNavigate()

    const [userData, setUserData] = useState(
        JSON.parse(localStorage.getItem('user'))
    )

    const [isEditing, setIsEditing] = useState(false)
    const [name, setName] = useState(userData.name)
    const [email, setEmail] = useState(userData.email)

    const removeUser = () => {
        localStorage.removeItem('user')
        navigate("/") 
    }

    const handleSave = () => {
        const updatedUser = { name, email }
        localStorage.setItem('user', JSON.stringify(updatedUser))
        setUserData(updatedUser)
        setIsEditing(false)
    }

  return (
    <div className="profile">
        <img className="profile--img" src={headerUserImg} alt="user" />

        {isEditing ? (
            <div className="profile__edit">
                <input className="profile--input"
                    type="text" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                />
                <input className="profile--input"
                    type="email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                />
                <button onClick={handleSave}>Save</button>
            </div>
        ) : (
            <div className="profile__def">
                <h3>{userData?.name}</h3>
                <h4>{userData?.email}</h4>
            </div>
        )}

        <div style={{ marginTop: "15px" }} className="profile__btns">
            <button className="profile--edit" onClick={() => setIsEditing(true)}>Edit</button>
            <button className="profile--logout" onClick={removeUser}>
                Logout
            </button>
        </div>
    </div>
  )
}

export default Profile