const UserDate = [
    { img: "1.png", name: "Kaviya", city: "Thirumudivakkam", discription: "Front-End-Developer", skills: ["HTML", "Css", "Javascript", "TypeScript"], online: true },
    { img: "2.png", name: "Mahesh", city: "Kovai", discription: "Front-End-Developer", skills: ["HTML", "Css", "Javascript", "TypeScript", "SQL"], online: false },
    { img: "3.jpg", name: "Preethi", city: "Madurai", discription: "Front-End-Developer", skills: ["HTML", "Css", "Javascript", "TypeScript", "MangoDB"], online: true }
]



function User(props) {
    return (
        <div className="app-container">
            <div className={props.online ? "pro online" : "pro offline"}>{props.online ? "Online" : "Offline"}</div>
            <img src={props.img} alt="" />
            <div className="name">{props.name}</div>
            <div className="city">{props.city}</div>
            <div className="role">{props.discription}</div>
            <div className="buttons">
                <button className="Message">Message</button>
                <button className="Following">Following</button>
            </div>
            <div className="skills">
                <h3>Skills</h3>
                <ul>
                    {props.skills.map((skill, index) => (
                        <li key={index}>{skill}</li>
                    ))}
                </ul>
            </div>
        </div>
    )
}


export const UserCard = () => {
    return (
        <>
            {UserDate.map((user, index) => (
                <User key={index} name={user.name} city={user.city} discription={user.discription} skills={user.skills} online={user.online} img={user.img}/>
            ))}
        </>
    )

}
{/* <User online={true} name="John" city="Lords" discription="Back End Developer" skills={["HTML5", "CSS3", "Javascript ES6", "Java", "MangoDB"]} /> */ }
