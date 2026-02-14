import { useState } from 'react'
import './auth.css'
import 'normalize.css'
import Login from './Login'
import Register from './Register'
import axios from 'axios'

function Authentication({setIsLoggedIn, setUserUsername}){

    let [_switch, set_switch] = useState(true)
    let [username, setUsername] = useState("")
    let [password, setPassword] = useState("")

    function handleSuccess(res){
        localStorage.setItem("accessToken", res.data["accessToken"])
        setUserUsername(username)
        setIsLoggedIn(true)
    }

    function handleSubmit(e){
        e.preventDefault()
        if (_switch){
            axios({
                method: "post",
                url: "http://localhost:8000/api/auth/login",
                data: {
                    username,
                    password
                }
            }).then((res) => {handleSuccess(res)})
        }
        if (!_switch){
            axios({
                method: "post",
                url: "http://localhost:8000/api/auth/register",
                data: {
                    username,
                    password
                }
            }).then((res) => {handleSuccess(res)})
        }
    }

    return(
        <div className='auth-elem'>
           
                <button onClick={() => {set_switch(true)}} className={_switch ? "auth-header-button-clicked" : "auth-header-button"}>Sign In</button>
                <button onClick={() => {set_switch(false)}} className={!_switch ? "auth-header-button-clicked" : "auth-header-button"}>Sign Up</button>
            
            <form onSubmit={(e) => {handleSubmit(e)}}>
             {_switch ? <Login username={username} password={password} setUsername={setUsername} setPassword={setPassword}></Login> : <Register username={username} password={password} setUsername={setUsername} setPassword={setPassword}></Register>}
            </form>
            
        </div>
    )

}

export default Authentication