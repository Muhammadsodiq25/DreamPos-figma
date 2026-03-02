import { Route, Routes, Navigate } from "react-router-dom"
import { useEffect, useState } from "react"
import SignIn from "./pages/signIn/SignIn"
import Register from "./pages/register/Register"
import ForgotPassword from "./pages/forgotPassword/ForgotPassword"
import Sidebar from "./components/sidebar/Sidebar"
import Dashboard from "./pages/dashbaord/Dashboard"
import Header from "./components/header/Header"
import Profile from "./pages/profile/Profile"

const App = () => {

  const [userData, setUserData] = useState(null)

  useEffect(() => {
    const user = localStorage.getItem("user")
    if (user) {
      setUserData(JSON.parse(user))
    }
  }, [])

  return (
    <div className="container">
      <Sidebar/>
      <div style={{ width:`${userData ? '80%' : '100%'}`, padding:`${userData ? '20px' : '0px'}`}}>
        <Header />
        <Routes>

        <Route path="/profile" element={<Profile/>}/>

        <Route
          path="/"
          element={userData ? <Navigate to="/home" /> : <SignIn />}
        />

        <Route
          path="/home"
          element={userData ? <Dashboard /> : <Navigate to="/" />}
        />

        <Route path="/register" element={<Register />} />
        <Route path="/forgot_password" element={<ForgotPassword />} />

      </Routes>
      </div>
    </div>
  )
}

export default App