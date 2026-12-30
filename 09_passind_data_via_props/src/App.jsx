import React from "react";
import"bootstrap/dist/css/bootstrap.min.css";
import './App.css';
import Item from "./componets/item";


function App (){
  let fooditems = ['Dal' , 'milk', 'roti', 'chawal','paneer','ghee' ]
  return (
  <>
    <h1 className="display-4">Healthy Food</h1>
    <ul className="list-group">
      {fooditems.map(item => <li key={item} className="list-group-item">{item}</li>)}
    </ul>
    
    {/* <container>This is a healthy food container it is good for overall health and wellness</container> */}
  </>
  )
}

export default App;