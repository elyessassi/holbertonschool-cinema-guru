import { faStar as faStarSolid } from "@fortawesome/free-solid-svg-icons"
import { faClock as faClockSolid } from "@fortawesome/free-solid-svg-icons"
import { faClock as faClockRegular} from "@fortawesome/free-regular-svg-icons"
import { faStar as faStarRegular} from "@fortawesome/free-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import axios from "axios"
import { useEffect, useState } from "react"
import Tag from "./Tag"

function MovieCard({movie}){
    let [isFavorite, setIsFavorite] = useState(false)
    let [isWatchLater, setIsWatchLater] = useState(false)
    let [favHovered, setFavHovered] = useState(false)
    let [wlhovered, setWlHovered] = useState(false)

    function findMovie(arrayOfMovies, movieToFind){        
        for (let i = 0; i < arrayOfMovies.length; i++){
            console.log(`${movieToFind.id}  ${arrayOfMovies[i].id}  ${arrayOfMovies[i].id == movieToFind.id}`)
            if (arrayOfMovies[i].id == movieToFind.id){
                return(true)
            }
        }
        return(false)
    }
    // maybe i must make it on every render so when i click on the fav or wl icon the style of the icon changes automatically

    useEffect(() => {
        axios.get("http://localhost:8000/api/titles/favorite", {headers: {"Authorization": `Bearer ${localStorage.getItem('accessToken')}`}}).then((res) => {findMovie(res.data, movie) ? setIsFavorite(true) : setIsFavorite(false)})
        axios.get("http://localhost:8000/api/titles/watchlater", {headers: {"Authorization": `Bearer ${localStorage.getItem('accessToken')}`}}).then((res) => {findMovie(res.data, movie) ? setIsWatchLater(true) : setIsWatchLater(false)})
        setTimeout(() => {console.log(isFavorite)}, 1000)
    }, [])
    
    function handleClick(type){
        console.log(isFavorite)
        if (type == "favorite"){
            if (!isFavorite){
                setIsFavorite(!isFavorite)
                axios.post(`http://localhost:8000/api/titles/${type}/${movie.imdbId}`,{}, {headers: {"Authorization": `Bearer ${localStorage.getItem('accessToken')}`}})
            }
            else {
                setIsFavorite(!isFavorite)
                axios.delete(`http://localhost:8000/api/titles/${type}/${movie.imdbId}`, {headers: {"Authorization": `Bearer ${localStorage.getItem('accessToken')}`}})
            }
        }
        if (type == "watchlater"){
            if (!isWatchLater){
                setIsWatchLater(!isWatchLater)
                axios.post(`http://localhost:8000/api/titles/${type}/${movie.imdbId}`, {}, {headers: {"Authorization": `Bearer ${localStorage.getItem('accessToken')}`}})
            }
            else {
                setIsWatchLater(!isWatchLater)
                axios.delete(`http://localhost:8000/api/titles/${type}/${movie.imdbId}`, {headers: {"Authorization": `Bearer ${localStorage.getItem('accessToken')}`}})
            }
        }
    }

    // the returned jsx is not complete
    return(<li className="movie-card">
            <div className="movie-image" style={{backgroundImage: `url(${movie.imageurls}), url(src/assets/unavailable_img.png)`}}>
                <div className="icons-bar">
                <FontAwesomeIcon icon={wlhovered == isWatchLater ? faClockRegular : faClockSolid} onClick={() => {handleClick("watchlater")}} className="icon" onMouseEnter={() => setWlHovered(true)} onMouseLeave={() => setWlHovered(false)}></FontAwesomeIcon>
                <FontAwesomeIcon icon={favHovered == isFavorite ? faStarRegular : faStarSolid} onClick={() => {handleClick("favorite")}} className="icon" onMouseEnter={() => setFavHovered(true)} onMouseLeave={() => setFavHovered(false)}></FontAwesomeIcon>
                </div>
                <div className="title-bar">
                    {movie.title}
                </div>
            </div>
            <div className="movie-metadata">
                <div className="movie-synopsis">
                    {movie.synopsis}
                </div>
                <div className="movie-tags">
                    {movie.genres.map(name => <Tag genre={name} filter={false}></Tag>)}
                </div>
            </div> 
        </li>)
}

export default MovieCard