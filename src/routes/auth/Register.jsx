import "./auth.css"
import "normalize.css"
import Button from "../../components/general/Button"
import Input from "../../components/general/Input"
import { faUser } from "@fortawesome/free-solid-svg-icons"
import { faPlus } from "@fortawesome/free-solid-svg-icons"
import { faKey } from "@fortawesome/free-solid-svg-icons"

function Register({username, password, setUsername, setPassword}){

    return(<>
            <div className="auth-container">
                <div className="auth-container-child">
                    <div className="auth-label-container">
                        <p>Create a new account</p>
                    </div>
                    <div>
                        <Input label={"Username"} type={"text"} className={"AuthInput"} value={username} setValue={setUsername} icon={faUser} labelClass={"auth-label"}></Input>
                    </div>
                    <div>
                        <Input label={"Password"} type={"password"} className={"AuthInput"} value={password} setValue={setPassword} icon={faKey} labelClass={"auth-label"}></Input>
                    </div>
                    <div className="auth-button-container">
                        <Button label={"Sign In"} className={"button-style"} icon={faPlus} /** there is a property that i didnt add called onClick */></Button>
                    </div>
                </div>
            </div>

            </>)
    
}

export default Register