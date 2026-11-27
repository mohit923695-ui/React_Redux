import "bootstrap/dist/css/bootstrap.min.css";
import AppName from "./components/appname";
import AppTodo from "./AppTodo";
import Todoitem1 from "./components/Todoitem1";
import Todoitem2 from "./components/Todoitem2";
import "./index.css";

function App() {
  return (
    <center className="todo-container">
      <AppName />
      <AppTodo />
      <div class="item-container">
        <Todoitem1 />
        <Todoitem2 />
      </div>
    </center>
  );
}

export default App;
