
import Clockheading from './components/Clockheading.jsx';
import ClockSlogan from './components/ClockSlogan.jsx';
import Currenttime from './components/Currenttime.jsx';
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';



function App (){
  return (
    <center>
      <div>
      <Clockheading />
      <ClockSlogan />
      <Currenttime />
    </div>
    </center>
  )
}

export default App;