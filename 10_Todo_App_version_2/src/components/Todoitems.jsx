import Todoitem from "./Todoitem"

const Todoitems = ({ todoitem }) => {

  return (
  <div class="item-container">
    {todoitem.map((item, index) => (
      <Todoitem key={index} todoitem={item.name} duedate={item.duedate} />
    ))}
      </div>
  );
}

export default Todoitems;