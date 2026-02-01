import React from "react";
import "./List.css";

function List({ task, time, index, deleteTask, displayEditForm }) {
  return (
      <div className="contaiiner">
        <h3>{task}</h3>
        <h3>{time}</h3>
        <div className="buttons">
          <button onClick={() => deleteTask(index)}> Delete</button>
          <button onClick={() => displayEditForm(index)}> Edit</button>
        </div>
      </div>
   
  );
}

export default List;
