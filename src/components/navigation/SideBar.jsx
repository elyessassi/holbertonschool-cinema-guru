import { useEffect, useState } from "react"
import "./navigation.css"
import {useNavigate} from "react-router-dom"
import axios from "axios"
import { faFolder, faStar, faClock, faArrowRight } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import Activity from "../Activity"

function SideBar(){
    let [selected, setSelected] = useState("home")
    let [small, setSmall] = useState(true)
    let [activities, setActivities] = useState([])
    let [showActivities, setShowActivities] = useState(false)
    let navigate = useNavigate()

    function setPage(pageName){
        setSelected(pageName)
        navigate("/" + pageName)
    }

    useEffect(() => {
        axios({
            method: "GET",
            url: "http://localhost:8000/api/activity",
            headers: {"Authorization": `Bearer ${localStorage.getItem('accessToken')}`}
            // maybe i must add the token here that keep that in mind

        }).then((res) => {
            setActivities(res.data)
        })
    }, [])


    return(
        <>
            <nav className="sidebar">
                <ul>
                    <li className={selected == "home" ? "selectedRow" : "notSelectedRow"} onClick={() => {setSelected("home"); setPage("home")}}>
                        <div><FontAwesomeIcon icon={faFolder}></FontAwesomeIcon><span>Home</span></div>
                        <FontAwesomeIcon icon={faArrowRight}></FontAwesomeIcon>
                    </li>
                    <li className={selected == "favorites" ? "selectedRow" : "notSelectedRow"} onClick={() => {setSelected("favorites"); setPage("favorites")}}>
                        <div><FontAwesomeIcon icon={faStar}></FontAwesomeIcon><span>Favorites</span></div>
                        <FontAwesomeIcon icon={faArrowRight}></FontAwesomeIcon>
                    </li>
                    <li className={selected == "watchlist" ? "selectedRow" : "notSelectedRow"} onClick={() => {setSelected("watchlist"); setPage("watchlist")}}>
                        <div><FontAwesomeIcon icon={faClock}></FontAwesomeIcon><span className="test">Watch Later</span></div>
                        <FontAwesomeIcon icon={faArrowRight}></FontAwesomeIcon>
                    </li>
                </ul>
                <div className="activity-field">
                    <h1>Latest Activties</h1>
                    <li>
                        {activities.map(activity => <Activity activity={activity}></Activity>)}
                    </li>
                </div>
            </nav>
        </>
    )
}

export default SideBar