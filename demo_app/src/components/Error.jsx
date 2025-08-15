import { useEffect,useState } from "react";
import { Button} from "react-bootstrap";
import { useLocation,useNavigate } from "react-router-dom";
const Error = () =>{
    const [count1,setCount1]= useState(0);
    const [count2,setCount2]= useState(0);
    const [count3,setCount3]= useState(0);

useEffect(() =>{
    console.log("useffect has been re-rendered");    
},[count1,count2,count3]);

return(

    <div>
        <Button onClick={() => setCount1(count+1)}>count1---{count1}</Button>
        <Button onClick={() => setCount2(count+1)}>count2---{count2}</Button>
        <Button onClick={() => setCount3(count+1)}>count1---{count3}</Button>
    </div>
)
}
export default Error