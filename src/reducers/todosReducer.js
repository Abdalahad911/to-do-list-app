/* eslint-disable no-fallthrough */
import { v4 as uuidv4 } from "uuid";

export function todosReducer(currentTodos, action) {
  // eslint-disable-next-line default-case
  switch (action.type) {
    case "add": {
      let { inputState } = action.payload;

      if (inputState !== "") {
        let newTodo = {
          id: uuidv4(),
          title: inputState,
          details: "",
          isCompleted: false
        };
        let updatedToDo = [...currentTodos, newTodo];
        localStorage.setItem("todosss", JSON.stringify(updatedToDo));

        return updatedToDo;
      }
    }
    case "edit": {
      let { id, formDialogInput, taskEditId, formDialogDetailsInput } =
        action.payload;
      if (typeof id !== "string") {
        if (formDialogInput !== "") {
          let cloneOfTodos = currentTodos.map((e) => {
            if (e.id === taskEditId) {
              return {
                ...e,
                title: formDialogInput,
                details: formDialogDetailsInput
              };
            } else {
              return e;
            }
          });
          localStorage.setItem("todosss", JSON.stringify(cloneOfTodos));

          return cloneOfTodos;
        }
      }
    }
    case "delete": {
      let { taskToDeleteId, id } = action.payload;
      if (typeof id === "string") {
      } else {
        if (taskToDeleteId) {
          const updatedTodos = currentTodos.filter(
            (e) => e.id !== taskToDeleteId
          );

          localStorage.setItem("todosss", JSON.stringify(updatedTodos));

          return updatedTodos;
        }
      }
    }
    case "get": {
      let todos = JSON.parse(window.localStorage.getItem("todosss"));
      return todos;
    }
    case "check": {
      const { id } = action.payload;
      let updated = [...currentTodos];
      let cloneOfTodos = updated.map((e) => {
        if (e.id === id) {
          return { ...e, isCompleted: !e.isCompleted };
        }
        return e;
      });

      localStorage.setItem("todosss", JSON.stringify(cloneOfTodos));
      return cloneOfTodos;
    }
    // default: {
    //   throw Error(`anknown action  (${action.type})`);
    // }
  }
}
