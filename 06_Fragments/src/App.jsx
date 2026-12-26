import React from "react";
import"bootstrap/dist/css/bootstrap.min.css";
import"./App.css";
function App (){
  return <>
  <React.Fragment>
    <h1>Healthy Food</h1>
    <ul className="list-group">
  <li className="list-group-item">Dal</li>
  <li className="list-group-item">milk</li>
  <li className="list-group-item">roti</li>
  <li className="list-group-item">chawal</li>
  <li className="list-group-item">paneer</li>
</ul>
  </React.Fragment>
  </>
}

export default App;