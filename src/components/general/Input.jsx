import './general.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

function Input({label, type, className, value, setValue, icon, inputAttributes, labelClass}){

    function handleInput(e){
        setValue(e.target.value)
    }

    return(
        <>
            <label className={labelClass}><FontAwesomeIcon icon={icon}></FontAwesomeIcon> {label}:</label>
            <br></br>
            <input type={type} className={className} {...inputAttributes} onChange={(e) => {handleInput(e)}}></input>
        </>
    )
}

export default Input
