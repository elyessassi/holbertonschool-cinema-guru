import { useEffect, useState } from 'react'
import './App.css'
import Authentication from './routes/auth/Authentication'
import Dashboard from './components/dashboard/Dashboard'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userUsername, setUserUsername] = useState("")


  async function AuthRequest(token){
    let response = await fetch("http://localhost:8000/api/auth", {
      method: "POST",
      headers: {
        "Accept" : "application/json",
        "Authorization" :  `Bearer ${token}`
      }
    })
    let res = await response.json()
    return(res)
  }

  useEffect(() => {
    let token = localStorage.getItem("accessToken")
    let response = AuthRequest(token)
    response.then((value) => {
      if (value){
            setUserUsername(value["username"])
            setIsLoggedIn(true)
    }})


    
  } , [])

  

  return (
    isLoggedIn ? <Dashboard userUsername={userUsername} setIsLoggedIn={setIsLoggedIn}></Dashboard> : <Authentication setIsLoggedIn={setIsLoggedIn} setUserUsername={setUserUsername}></Authentication>
  )
}

export default App
