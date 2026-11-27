function AppTodo() {
  return (
    <div className="container text-center">
        <div className="row kg-row">
          <div className="col-6">
            <input
              type="text"
              className="form-control"
              placeholder="Enter a here"
            />
          </div>

          <div className="col-4">
            <input type="date" className="form-control" />
          </div>

          <div className="col-2">
            <button type="button" class="btn-solid theme-success kg-button">
              Add
            </button>
          </div>
        </div>
      </div>

  );
}    

export default AppTodo;
