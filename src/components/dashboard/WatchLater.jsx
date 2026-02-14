import { useEffect, useState } from 'react'
import './dashboard.css'
import MovieCard from '../movies/MovieCard'
import axios from 'axios'

function WatchLater(){

    let [movies, setMovies] = useState([])

    useEffect(() =>
        {axios({
            url: "http://localhost:8000/api/titles/watchlater/",
            headers : {"Authorization": `Bearer ${localStorage.getItem('accessToken')}`}

        }).then((res) => {setMovies(res.data)})}
    , [])

    return(<>
        <div className='title-section'>
            <h1>MOVIES TO WATCH LATER</h1>
        </div>
        <div className="movie-section">
                {movies.map((movie) => {return <MovieCard movie={movie}></MovieCard>})}
        </div>
    </>)
}

export default WatchLater