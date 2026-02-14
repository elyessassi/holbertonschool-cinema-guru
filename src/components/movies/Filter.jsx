import SearchBar from "../general/SearchBar"
import SelectInput from "../general/SelectInput"
import Input from "../general/Input"
import "./movies.css"
import Tag from "./Tag"

function Filter({minYear, setMinYear, maxYear, setMaxYear, sort, setSort, genres, setGenres, title, setTitle}){
    return(
       
        <div className="filter-container">
            <div className="searchbar-and-select">
                <SearchBar setTitle={setTitle}></SearchBar>
                <div className="select-menus">
                    <div>
                        <Input label={"Min Date"} value={minYear} setValue={setMinYear} type={"number"} className={"DefaultInput"} labelClass={"input-label"}></Input>
                    </div>
                    <div>
                        <Input label={"Max Date"} value={maxYear} setValue={setMaxYear} type={"number"} className={"DefaultInput"} labelClass={"input-label"}></Input>
                    </div>
                    <div>
                        <SelectInput label={"Sort"} options={["Latest", "Oldest", "Highest Rated", "Lowest Rated"]} className={"selectLabel"} setValue={setSort} value={sort}></SelectInput>
                    </div>
                </div>
            </div>
            <div className="filter-tags">
                <Tag genre={"Action"} genres={genres} setGenres={setGenres} filter={true}></Tag>
                <Tag genre={"Drama"} genres={genres} setGenres={setGenres} filter={true}></Tag>
                <Tag genre={"Comedy"} genres={genres} setGenres={setGenres} filter={true}></Tag>
                <Tag genre={"Biography"} genres={genres} setGenres={setGenres} filter={true}></Tag>
                <Tag genre={"Romance"} genres={genres} setGenres={setGenres} filter={true}></Tag>
                <Tag genre={"Thriller"} genres={genres} setGenres={setGenres} filter={true}></Tag>
                <Tag genre={"War"} genres={genres} setGenres={setGenres} filter={true}></Tag>
                <Tag genre={"History"} genres={genres} setGenres={setGenres} filter={true}></Tag>
                <Tag genre={"Sport"} genres={genres} setGenres={setGenres} filter={true}></Tag>
                <Tag genre={"Sci-Fi"} genres={genres} setGenres={setGenres} filter={true}></Tag>
                <Tag genre={"Documentary"} genres={genres} setGenres={setGenres} filter={true}></Tag>
                <Tag genre={"Crime"} genres={genres} setGenres={setGenres} filter={true}></Tag>
                <Tag genre={"Fantasy"} genres={genres} setGenres={setGenres} filter={true}></Tag>
            </div>
        </div>
    )
}

export default Filter