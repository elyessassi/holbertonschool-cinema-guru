import "./dashboard.css"
import MovieCard from "../movies/MovieCard"
import Filter from "../movies/Filter"
import Button from "../general/Button"
import { useEffect, useState } from "react"
import axios from "axios"
import { some } from "lodash"

function HomePage(){
    let [movies, setMovies] = useState([])
    let [minYear, setMinYear] = useState(1970)
    let [maxYear, setMaxYear] = useState(2022)
    let [genres, setGenres] = useState([])
    let [sort, setSort] = useState("")
    let [title, setTitle] = useState("")
    let [page, setPage] = useState(1)

    useEffect(() => {loadMovies(page); console.log("donebro")}, [sort, page, title, genres])

    function loadMovies(page) {
        let params = {
            minYear,
            maxYear,
            genres,
            title,
            sort,
            page
        }

        let url = new URL("http://localhost:8000/api/titles/advancedsearch")
        url.search = new URLSearchParams(params)
        console.log(url)

        axios({method: "GET", url: url, headers: {"Authorization": `Bearer ${localStorage.getItem('accessToken')}`}}).then((resMovies) => {setMovies(resMovies.data.titles)})
    }

    return(<>
            <div className="filter-section">
                <Filter minYear={minYear} setMinYear={setMinYear} maxYear={maxYear} setMaxYear={setMaxYear} genres={genres} setGenres={setGenres} sort={sort} setSort={setSort} title={title} setTitle={setTitle}></Filter>
            </div>
            <div className="movie-section">
                {movies.map((movie) => {return <MovieCard movie={movie}></MovieCard>})}
            </div>
            <div className="load-more-btn-style">
            <Button label={"Load more..."} onClick={() => {setPage(page+1)}}></Button>
            </div>
            </>)
}

export default HomePage

