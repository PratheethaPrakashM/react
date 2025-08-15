import { useEffect,useState } from "react";
import { Button,Card,CardBody,CardHeader,FormControl,Table} from "react-bootstrap";
import { useLocation,useNavigate } from "react-router-dom";
import {Modal} from "react-bootstrap";
const View = () =>{
    const navigate = useNavigate();
    const location = useLocation();
    const [users, setUsers]= useState([]);
    const [editIndex, setEditIndex] = useState(-1);
    const [editUser, setEditUser]= useState({});
    const [showModal,setShowModal]=useState(false);
    const [viewUser,setViewUser]=useState(null);

    useEffect(() => {
        if(location.state?.users?.length >=1){
            setUsers(location.state.users);
        }
    },[]);
    function handleBack(){
        navigate("/", {
            state: {
                users: users
            }
        });
    }

    function handleEdit(user,index){
        setEditIndex(index);
        setEditUser(user);
    }

    function handleChange(event){
        if(event.target.name === "userAge"){
            setEditUser({...editUser,[event.target.name]:Number(event.target.value)});
        }else{
            setEditUser({...editUser,[event.target.name]:(event.target.value)})
        }
    }
    function handleSave(){
        const updateUsers = users.map((user,index) => {
            if(index === editIndex){
                return editUser;
            } else{
                return user;
            }
        });
        setUsers(updateUsers);
        setEditUser({});
        setEditIndex(-1);
    }

    function handleCancel(){
        setEditIndex(-1);
        setEditUser({});
    }

    function handleDelete(index){
     const updateUsers= users.filter((_,id)=> id!==index)
        setUsers(updateUsers)
        
}

    function handleView(user){
     setViewUser(user);
     setShowModal(true);

}

    return (
        <div className="container-fluid">
            <Card>
                <CardHeader classname="d-flex align-item-center">
                    <i className="btn btn-warning bi bi-arrow-left me-3" onClick={handleBack}></i>
                    <h1>
                        view details
                    </h1>
                </CardHeader>
                <CardBody>
                   <Table bordered hover responsive stripped>
                     <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Place</th>
                            <th colSpan={3}>Actions</th>
                        </tr>
                     </thead>
                     <tbody>
                        {users.map((user, index) => {
                            return (
                                <tr key={index}>
                                    <td>{index+1}</td>
                                    <td>{
                                    index === editIndex?
                                    <FormControl value={editUser.userName} onChange={handleChange} name="userName"/>
                                    :
                                    user.userName
                                    }
                                    </td>
                                    <td>{
                                    index === editIndex?
                                    <FormControl type="number" value={editUser.userAge} onChange={handleChange} name="userAge"/>
                                    :
                                    user.userAge
                                    }
                                    </td>
                                    <td>{
                                    index === editIndex?
                                    <FormControl value={editUser.userPlace} onChange={handleChange} name="userPlace"/>
                                    :
                                    user.userPlace
                                    }
                                    </td>
                                    <td>{
                                       <Button className="btn-info bi-eye" onClick={() => handleView(user)}></Button>
                                        }
                                    </td>
                                    <td>
                                        {
                                            index === editIndex?
                                            <Button className="btn-info bi-floppy" onClick={handleSave}></Button>
                                            :
                                             <Button className="bi-pencil" onClick={() => handleEdit(user,index)}></Button>
                                        }
                                    </td>        
                                    <td>
                                        {
                                            index ===editIndex
                                            ?
                                            <Button className="btn-warning bi-x" onClick={handleCancel}></Button>
                                            :
                                            <Button className=" btn-danger bi-trash" onClick={() =>handleDelete(index)}></Button>              

                                        }
                                        </td>
                                </tr>
                            );
                        })}
                     </tbody>
                   </Table>
                </CardBody>
            </Card>
            <Modal show={showModal} onHide={() => setShowModal(false)}>
    <Modal.Header closeButton>
        <Modal.Title>User Details</Modal.Title>
    </Modal.Header>
    <Modal.Body>
        {viewUser && (
            <>
                <p><strong>Name:</strong> {viewUser.userName}</p>
                <p><strong>Age:</strong> {viewUser.userAge}</p>
                <p><strong>Place:</strong> {viewUser.userPlace}</p>
            </>
        )}
    </Modal.Body>
    <Modal.Footer>
        <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
        </Button>
    </Modal.Footer>
</Modal>

        </div>
    )
}
export default View