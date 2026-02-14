import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import "./navigation.css"
import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons"

function Header({userUsername, setIsLoggedIn}){

    function logout(){
        localStorage.removeItem("accessToken")
        setIsLoggedIn(false)
    }

    return(
        <>
            <nav className="navbar-style">
                <p>Cinema Guru</p>
                <div>
                    <img src="https://picsum.photos/100/100"></img>
                    <p>welcome {userUsername}</p>
                    <span onClick={logout}>
                        <FontAwesomeIcon icon={faRightFromBracket} />
                        <p>Log out</p>
                    </span>
                </div>
            </nav>
        </>
    )
}

export default Header