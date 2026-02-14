import './general.css'

function SelectInput({label, options, className, value, setValue}){


    function handleSelect(e){
        setValue(e.target.value.toLowerCase().replace(" ", ""))
    }

    return(
        <>
            <label className={className}>{label}</label>
            <br></br>
            <select onChange={e => {handleSelect(e)}}>
                {options.map((op) => {return <option>{op}</option>})}
            </select>
        </>
    )
}

export default SelectInput