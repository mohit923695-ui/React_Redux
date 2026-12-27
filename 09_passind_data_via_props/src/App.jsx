import React from "react";
import"bootstrap/dist/css/bootstrap.min.css";
function App (){
  let fooditems = ['Dal' , 'milk', 'roti', 'chawal','paneer','ghee' ]
  return (
  <>
    <h1>Healthy Food</h1>
    <ul className="list-group">
      {fooditems.map(item => <li key={item} className="list-group-item">{item}</li>)}
    </ul>
  </>
  )
}

export default App;