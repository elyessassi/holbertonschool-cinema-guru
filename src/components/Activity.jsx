import "./components.css"

function Activity({activity}){

    let date = new Date(activity.createdAt).toLocaleDateString("en-GB", {day: "numeric", month: "long", year: "numeric"})

    return(
        <p className="activity"><span>{activity.user.username}</span> added <span>{activity.title.title}</span> to {activity.activityType == "favorite" ? "favorites" : "Watch Later"} - {date}</p>
    )
}

export default Activity