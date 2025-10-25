import "./Navbar.css"
import {Link} from "react-router-dom"
import {useEffect,useState} from "react";

function Navbar(props)
{
    let[search,setSearch]  = useState("");
    let[Arr,setArr] = useState([]);

    const users = ["Harman", "Harshit", "Aditya", "Amit", "Aryan", "Anvi", "Abhishek"];
    useEffect(  ()=>{
        if(search==="")
        {
            setArr([]);
        }
        else
        {
            setArr(users.filter((element)=>element.toLowerCase().includes(search.toLowerCase())))
        }
    } , [search]);

    return <div className="navbar">
        <h1 className="logo">{props.name}</h1>
        <div className="nav-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/about" className="nav-link">About Us</Link>
            <Link to="/contact" className="nav-link">Contact Us</Link>
            <Link to="/feedback" className="nav-link">Feedback</Link>
        </div>
        <div className="search-container">
            <input
            type="text"
            className="search-box"
            placeholder="Enter users..."
            onChange={(event)=>setSearch(event.target.value)}
            value={search}/>
            <ul className="dropdown">
                {Arr.map((element,index)=><li key = {index} className="dropdown-item">{element}</li>)}
            </ul>
        </div>

        <div>
           
        </div>
    </div>
}
export default Navbar;