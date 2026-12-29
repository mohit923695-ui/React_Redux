import "bootstrap/dist/css/bootstrap.min.css";
import AppName from "./components/appname";
import AppTodo from "./AppTodo";
import "./index.css";
import Todoitem from "./components/Todoitem";
import Todoitems from "./components/Todoitems";


function App() {

  const todoitem = [
    {
      name: "buy milk",
      duedate: "4/12/2024",
    },
    {
      name: "go to collage",
      duedate: "4/12/2024",
    },
    {
      name: "go to gym",
      duedate: "4/12/2026",
    }
  ]
  return (
    <center className="todo-container">
      <AppName />
      <AppTodo />
      <Todoitems todoitem={todoitem} />
    </center>
  );
}

export default App;
