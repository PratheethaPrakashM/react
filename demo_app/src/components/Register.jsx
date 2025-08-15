import {Button, FormControl } from "react-bootstrap";
import { useEffect,useState } from "react";
import{useLocation,useNavigate} from "react-router-dom";
function Register () {
    const navigate = useNavigate();
    const location = useLocation();
    const [user,setUser] = useState({
        userName:"",
        userAge :"",
        userPlace:""
    });
    const [users,setUsers] = useState([]);

    function handleChange(event){
        if(event.target.name === "userAge")
        {
            setUser({ ...user,[event.target.name]:Number(event.target.value)});
        }else{
            setUser({...user,[event.target.name]:event.target.value});
        }
    }

    function handleSubmit(event){
        event.preventDefault();
        setUsers([...users, user]);
        setUser({
             userName:"",
             userAge:"",
             userPlace:""
        });
    }
function handleView(){
    navigate("/V", {
        state:{
            users: users
        }
    });
}
    useEffect(()=>{
        if(location.state?.users?.length >= 1){
            setUsers(location.state.users)
        }
    },[]);

return(
    <div className="container w-75 mt-5 pt-5">
         <div className="card">
            <div className="card-header d-flex justify-content-between align-item-center">
                <h1>Register user</h1>
                <Button className="bi-table btn-info" onClick={(handleView)}><sup>{users.length}</sup></Button>     
            </div>
                <form autoComplete="on" onSubmit={(handleSubmit)}>
                    <div className="card-body">
                        <FormControl className="mb-1" onChange= {handleChange} value={user.userName}
                           type="text" name="userName" autoComplete="on" placeholder="enter your name" />
                        <FormControl className="mb-1" onChange={handleChange} value={user.userAge} 
                        type="number" name="userAge" placeholder="enter your age"/>
                        <FormControl onChange={handleChange} value={user.userPlace}
                         type="text" name="userPlace" placeholder="enter your place"/>
                    </div>
                
                      <div className="card-footer">
                         <button className="btn btn-primary" type="submit">register</button>
                       </div>
                </form>
          </div>
    </div>
);
}


export default Register