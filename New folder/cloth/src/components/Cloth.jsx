import { Table } from "react-bootstrap";
import { useState, useEffect } from "react";
import axios from "axios";

const Cloth = () => {
    const [clothes, setClothes] = useState([]);

    async function fetchData() {
        try {
            const response1 = await axios.get("https://fakestoreapi.com/products/category/jewelery");
            const response2 = await axios.get("https://fakestoreapi.com/products/category/electronics");
            setClothes([...response1.data,...response2.data]);
        } catch (error) {
            console.error("Error:", error);
        }
    }

    useEffect(() => {
        fetchData();
    }, []);
    return (
        <Table responsive bordered hover striped>
            <thead>
                <tr>
                    <th>#</th>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Image</th>
                    <th>Rating Rate</th>
                    <th>Rating Count</th>
                </tr>
            </thead>
            <tbody>
                {clothes.map((cloth, key) => (
                    <tr key={key}>
                        <td>{key + 1}</td>
                        <td>{cloth.title}</td>
                        <td>{cloth.category}</td>
                        <td><img src={cloth.image} alt={cloth.title} width="50" /></td>
                        <td>{cloth.rating?.rate}</td>
                        <td>{cloth.rating?.count}</td>
                    </tr>
                ))}
            </tbody>
        </Table>
    );
};

export default Cloth;
