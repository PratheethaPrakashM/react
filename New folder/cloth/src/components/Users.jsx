import { Table } from "react-bootstrap";
import{useState,useEffect} from "react";
import axios from "axios"

const Users = ()=>{
const[users,setUsers]=useState([]);

async function fetchData(){
    
        const response= await axios.get("https://dummyjson.com/users");
        setUsers([...response.data.users]);
}

useEffect(()=>{
fetchData();
},[]);
return (
    <Table responsive bordered hover striped>
        <thead>
            <tr>
                <th>Id</th>
                <th>Firstname</th>
                <th>Address.address</th>
                <th>Hair.type</th>
            </tr>
        </thead>
        <tbody>
            {users.map((users,key)=>(
            <tr key={key}>
              <td>{key+1}</td>  
               <td>{users.firstname}</td>  
                <td>{users.address.address}</td>  
                 <td>{users.hair?.type==="Curly"?"Curly":users.hair?.type}</td>  
            </tr>
         ) )}
        </tbody>
    </Table>
)
}
export default Users