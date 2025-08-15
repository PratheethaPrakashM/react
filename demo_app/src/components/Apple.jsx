import { Button } from "react-bootstrap";
import { useState } from "react"
function Apple() {
    const [source,Setsource]=useState("https://i.gifer.com/origin/be/be054bb526dfebbea1c10a2828b7cdc0_w200.gif");
    const [count,Setcount]=useState(0);


    const img1="https://i.gifer.com/origin/be/be054bb526dfebbea1c10a2828b7cdc0_w200.gif";
    const img2="https://kaifankuzhimanthi.com/assets/images/resource/menu1.jpg";

    function handleClick(){
        Setcount(count +1) ;
        if(count % 2===0)
        {
            Setsource(img1);
        }
        else{
            Setsource(img2);
        }
    }
  return (
    <>
    <div>
        <Button onClick={handleClick}>click me</Button>
      <img src = {source}  style={{height:"400px"}}/>
    </div>
    </>
  )
}

export default Apple
