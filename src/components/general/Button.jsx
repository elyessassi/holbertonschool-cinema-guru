import 'normalize.css'
import './general.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

function Button({label, className, onClick, icon}){
    return(
        <button className="button-style" onClick={onClick}><FontAwesomeIcon icon={icon} ></FontAwesomeIcon> {label}</button>
    )
    
}


export default Button