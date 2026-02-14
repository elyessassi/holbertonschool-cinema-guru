import { useState } from "react"
import "./movies.css"

function Tag({genre, filter, genres, setGenres}){

    let [selected, setSelected] = useState(false)

    function handleTag(){
        if (selected == true){
            setGenres(genres.filter((item) => {item != genre}))
            setSelected(false)
        }
        else {
            setGenres([...genres, genre])
            setSelected(true)
        }
    }

    return(
        <li onClick={handleTag} className={selected || !filter ? "genre-tag selected-tag" : "genre-tag"}>{genre}</li>
    )
}

export default Tag