

import { FormControl } from "react-bootstrap";
function Demo1(){
return(
    <div className="container w-75 mt-3">
         <div className="card">
            <div className="card-header">
               <h2>Register user</h2>
            </div>
                <form>
        <div className="card-body">
          <label for="Name" className="form-label">Name</label>
          <FormControl type="text" autofocus name="Name" placeholder="Enter your Name" />

          <label for="Age" className="form-label">Age</label>
          <FormControl type="text" name="Age" placeholder="Enter your Age" />

          <label for="Place" className="form-label">Place</label>
          <FormControl type="text" name="Place" placeholder="Enter your Place"/>
        </div>

        <div className="card-footer">
          <button type="button" className="btn btn-primary">Submit</button>
        </div>

      </form>

          </div>
    </div>
);
}

export default Demo1