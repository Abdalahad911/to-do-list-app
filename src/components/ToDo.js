import Stack from "@mui/material/Stack";
import IconButton from "@mui/material/IconButton";
import CheckIcon from "@mui/icons-material/Check";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import * as React from "react";
import { useContext } from "react";
import { TodosContext } from "../Contexts/todosContext";
// import handelinput
export default function ToDo({
  id,
  title,
  details,
  isCompleted,
  handelInputEdit,
  handelDeleteModal
}) {
  let { todosState, dispatch } = useContext(TodosContext);

  return (
    <>
      <Stack
        className="to-do"
        direction="row"
        spacing={0.5}
        sx={{
          justifyContent: "space-between",
          alignItems: "center",
          gap: "10px"
        }}
      >
        <div
          className="about-of-todo"
          style={{ whiteSpace: "wrap", wordBreak: "break-word" }}
        >
          <h3 style={{ textDecoration: isCompleted ? "line-through" : "none" }}>
            {title}
          </h3>
          <p>{details}</p>
        </div>
        <div className="icons">
          <IconButton
            aria-label="check"
            className="icon"
            onClick={(e) => {
              handelCheck(id);
            }}
            style={{
              backgroundColor: isCompleted ? "#8bc34a" : "white",
              color: isCompleted ? "white" : "#8bc34a "
            }}
          >
            <CheckIcon />
          </IconButton>
          <IconButton
            aria-label="check"
            className="icon"
            onClick={() => {
              // edit(id);
              handelInputEdit(id);
            }}
          >
            <EditIcon />
          </IconButton>
          <IconButton
            aria-label="check"
            className="icon"
            onClick={() => {
              handelDeleteModal(id);
            }}
          >
            <DeleteIcon />
          </IconButton>
        </div>
        {/* <Button onClick={handleOpen}>Open modal</Button> */}
      </Stack>
    </>
  );

  function handelCheck(id) {
    dispatch({ type: "check", payload: { id: id } });
  }
}
