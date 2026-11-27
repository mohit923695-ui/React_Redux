function Todoitem2() {

  let todoitem = 'go to college';
  let duedate = '4/12/2024';
  return (
    <div className="container ">
      <div className="row kg-row">
        <div className="col-6">{todoitem}</div>

        <div className="col-4">{duedate}</div>

        <div className="col-2">
          <button type="button" class="btn-solid theme-danger kg-button">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default Todoitem2;
