import css from "./taskList.module.css";
import { nanoid } from "nanoid";
import { Component } from "react";

export default class TaskList extends Component {
  state = {
    tasks: [
      {
        id: 1,
        task: "get some food",
      },
    ],
    inputValue: "",
  };

  handleChange = (e) => {
    this.setState({
      inputValue: e.target.value,
    });
  };

  addTask = (e) => {
    e.preventDefault();

    this.setState((prevState) => ({
      tasks: [
        ...prevState.tasks,
        {
          id: nanoid(),
          task: prevState.inputValue,
        },
      ],

      inputValue: "",
    }));
  };

  deleteTask = (id) => {
    this.setState((prevState) => ({
      tasks: prevState.tasks.filter((task) => task.id !== id),
    }));
  };

  render() {
    return (
      <div className={css.container}>
        <form className={css.form} onSubmit={this.addTask}>
          <input
            type="text"
            value={this.state.inputValue}
            onChange={this.handleChange}
          />
          <button type="submit"> Add task</button>
        </form>

        <ul className={css.list}>
          {this.state.tasks.map((task) => (
            <li className={css.item} key={task.id}>
              {task.task}
              <button
                className={css.deleteButton}
                onClick={() => this.deleteTask(task.id)}
              >
                delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}
