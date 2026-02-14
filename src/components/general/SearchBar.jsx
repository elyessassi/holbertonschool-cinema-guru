import './general.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSearch } from '@fortawesome/free-solid-svg-icons'

function SearchBar({title, setTitle}){

    function handleInput(e){
        setTitle(e.target.value)
    }

    return(
        <div className='searchbar'>
            <FontAwesomeIcon icon={faSearch} className='searchbar-icon'></FontAwesomeIcon>
            <input type='text' placeholder='Search Movies' className='searchbar-input' onChange={(e) => {handleInput(e)}}></input>
        </div>
    )
}

export default SearchBar