import axios from "axios";
import { useEffect, useState } from "react"
import { Button, Card, CardBody, CardHeader, Modal, Table } from "react-bootstrap"

const Test3 = () => {

    const [users, setUsers] = useState([]);
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);

    async function getData() {
        const response = await axios.get("https://dummyjson.com/users?limit=5");
        setUsers(response.data.users);
    }

    useEffect(() => {
        getData();
    }, []);

    const [user, setUser] = useState({
        "id": "",
        "firstName": "",
        "lastName": "",
        "maidenName": "",
        "age": "",
        "gender": "",
        "email": "",
        "phone": "",
        "username": "",
        "password": "",
        "birthDate": "",
        "image": "",
        "bloodGroup": "",
        "height": "",
        "weight": "",
        "eyeColor": "",
        "hair": {
            "color": "",
            "type": ""
        },
        "ip": "",
        "address": {
            "address": "",
            "city": "",
            "state": "",
            "stateCode": "",
            "postalCode": "",
            "coordinates": {
                "lat": "",
                "lng": ""
            },
            "country": ""
        },
        "macAddress": "",
        "university": "",
        "bank": {
            "cardExpire": "",
            "cardNumber": "",
            "cardType": "",
            "currency": "",
            "iban": ""
        },
        "company": {
            "department": "",
            "name": "",
            "title": "",
            "address": {
                "address": "",
                "city": "",
                "state": "",
                "stateCode": "",
                "postalCode": "",
                "coordinates": {
                    "lat": "",
                    "lng": ""
                },
                "country": ""
            }
        },
        "ein": "",
        "ssn": "",
        "userAgent": "",
        "crypto": {
            "coin": "",
            "wallet": "",
            "network": ""
        },
        "role": ""
    });
    async function handleViewOne(userId) {
        setShow(true);
        const response = await axios.get("https://dummyjson.com/users/" + userId);
        setUser(response.data);
    }

    async function handleDelete() {
        const response = await axios.delete("https://dummyjson.com/users/3");
        if (response.status === 200) {
            alert("User " + response.data.firstName + " has been deleted!");
        }
    }

    async function handleEdit() {
        const user = await axios.get("https://dummyjson.com/users/3");
        const response = await axios.put("https://dummyjson.com/users/3", { firstName: "", company: { name: "" } });
        if (response.status === 200) {
            alert("Old user " + user.data.firstName + " of " + user.data.company.name + " has been updated to " + response.data.firstName + " of " + response.data.company.name + "!");
        }
    }
 async function handleAdd() {
     const response =await axios.post("https://dummyjson.com/users/add",{
        image:"https://m.media-amazon.com/images/M/MV5BNWMzOTkyNzctZDU2OC00NTE3LTllZTAtOGE2MzUxOGEwYjA1XkEyXkFqcGc@._V1_.jpg",
        firstName:"pratheetha",
        lastName:"prakash",
        address :{
        city:"kollam"}
     });
     if(response.status ===201)
    {
        alert(" new user"+ response.data.image+"of"+response.data.firstName+ response.data.lastName+"city"+response.data.address.city+"has been added" )
    }
}
 
    return (
        <div className="container-fluid">
            <Card>
                <CardHeader className="d-flex align-items-center justify-content-between px-5">
                    <h1>View Users Here</h1>
                    <div className="btn-group">
                        <Modal show={show} onHide={handleClose}>
                            <Modal.Header closeButton>
                                <Modal.Title>
                                    <img src={user.image} width={"100px"} />
                                </Modal.Title>
                            </Modal.Header>
                            <Modal.Body>
                                <Table>
                                    <thead>
                                        <tr>
                                            <th>
                                                Name
                                            </th>
                                            <td>{user.firstName}{" "}{user.lastName}</td>
                                        </tr>
                                        <tr>
                                            <th>
                                                City
                                            </th>
                                            <td>{user.address.city}</td>
                                        </tr>
                                        <tr>
                                            <th>
                                                Postal Code
                                            </th>
                                            <td>{user.address.postalCode}</td>
                                        </tr>
                                        <tr>
                                            <th>
                                                Card Exp
                                            </th>
                                            <td>{user.bank.cardExpire}</td>
                                        </tr>
                                        <tr>
                                            <th>
                                                C. State
                                            </th>
                                            <td>{user.company.address.state}</td>
                                        </tr>
                                        <tr>
                                            <th>
                                                C. Latitude
                                            </th>
                                            <td>{user.company.address.coordinates.lat}</td>
                                        </tr>
                                        <tr>
                                            <th>
                                                C. Longitude
                                            </th>
                                            <td>{user.company.address.coordinates.lng}</td>
                                        </tr>
                                    </thead>
                                </Table>
                            </Modal.Body>
                        </Modal>
                        <Button className="bi-plus btn-success"onClick={handleAdd}></Button>
                        <Button className="bi-pencil btn-info" onClick={handleEdit}></Button>
                        <Button className="bi-trash btn-danger" onClick={handleDelete}></Button>
                    </div>
                </CardHeader>
                <CardBody>
                    <Table responsive bordered hover striped>
                        <thead>
                            <th>#</th>
                            <th>Image</th>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>P. City</th>
                            <th>P. P. Code</th>
                            <th>P. Card Exp</th>
                            <th>C. State</th>
                            <th>C. Latitude</th>
                            <th>C. Longitude</th>
                        </thead>
                        <tbody>
                            {users.map((user, key) => {
                                return (
                                    <tr key={key}>
                                        <td>{key + 1}</td>
                                        <td><img src={user.image} width={"100px"} onClick={() => handleViewOne(user.id)} /></td>
                                        <td>{user.firstName}</td>
                                        <td>{user.lastName}</td>
                                        <td>{user.address.city}</td>
                                        <td>{user.address.postalCode}</td>
                                        <td>{user.bank.cardExpire}</td>
                                        <td>{user.company.address.state}</td>
                                        <td>{user.company.address.coordinates.lat}</td>
                                        <td>{user.company.address.coordinates.lng}</td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </Table>
                </CardBody>
            </Card>
        </div>
    )
}

export default Test3