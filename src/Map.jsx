import axios from "axios";
import { useEffect, useState } from "react";

function Map(){
    const [user,setUser]=useState([]);
    useEffect(()=>{
        axios
        .get("http://localhost:5000/data")
        .then((response)=>{
            setUser(response.data);
        })
        .catch((err)=>{
            console.error("Fetching error:",err)
        });
    },[]);
    console.log(user);
    return(
        <>
        <div>
            <h1> Data base details</h1>
            <ul>
                {user.map((ann)=>(
                    <li>
                        {ann.name}
                        {"-"}
                        {ann.email}
                    </li>

                ))}
            </ul>

        </div>
        <div>
            <table>
                <tr>
                    <th>name</th>
                    <th>email</th>
                    <th>mobile </th>
                </tr>
                {user.map((bio)=>(
                    <tr key={bio.id}>
                        <td>{bio.name}</td>
                        <td>{bio.email}</td>
                        <td>{bio.mobile}</td>
                    </tr>
                ))}
            </table>
        </div>
        </>
    );
}
export default Map;