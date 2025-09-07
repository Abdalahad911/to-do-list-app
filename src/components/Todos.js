// Mui
import Container from "@mui/material/Container";
// Card
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
//==== Card ====

// Button
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Button from "@mui/material/Button";
//==== Button ====

import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";

// ==== Mui ====

// Routes
// ==== Routes ====

// React
import { useState } from "react";
import * as React from "react";
import { useContext } from "react";

import { useEffect, useMemo } from "react";
// ==== React ====

// Components
import ToDo from "./ToDo";

//==== Components ====

//==== Modals ====

// uuid
import { v4 as uuidv4 } from "uuid";
// ==== uuid ====

// Contexts
import { TodosContext } from "../Contexts/todosContext";
// import { toastContext } from "../Contexts/toastContext";
import { useToast } from "../Contexts/toastContext";
// Modals
//==== Modals ====
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";

// reducers

export default function ToDos() {
  let { todosState, dispatch } = useContext(TodosContext);
  // Edit Modal
  let [taskEditId, setTaskEditId] = useState(null);
  let [formDialogInput, setFormDialogInput] = useState("");
  let [formDialogDetailsInput, setFotmDialogDetailsInput] = useState("");
  let [openFormDialog, setOpenFormDialog] = useState(false);
  //===== Edit Modal =====

  // Delete Modal
  let [open, setOpen] = useState(false);
  let [taskToDeleteId, setTaskToDeleteId] = useState(null);
  //==== Delete Modal ====

  let handelToast = useToast();

  let [displayTodosType, setDisplayTodosType] = useState("all");

  let [inputState, setInputState] = useState("");

  useEffect(() => {
    if (window.localStorage.getItem("todosss")) {
      dispatch({ type: "get" });
    }
  }, []);

  let displayTodos = todosState;

  let completedTodos = useMemo(() => {
    return todosState.filter((e) => {
      return e.isCompleted === true;
    });
  }, [todosState]);

  let notCompletedTodos = useMemo(() => {
    return todosState.filter((e) => {
      return e.isCompleted !== true;
    });
  }, [todosState]);

  if (displayTodosType === "completed") {
    displayTodos = completedTodos;
  } else if (displayTodosType === "notCompleted") {
    displayTodos = notCompletedTodos;
  }

  let toDosList = displayTodos.map((e) => {
    return (
      <ToDo
        key={e.id}
        id={e.id}
        title={e.title}
        details={e.details}
        isCompleted={e.isCompleted}
        handelInputEdit={edit}
        handelDeleteModal={handelDeleteModal}
      />
    );
  });
  return (
    <>
      <Container
        maxWidth="sm"
        sx={{
          padding: "0",

          px: {
            xs: 2
          }
        }}
        className="main"
      >
        <Card
          variant="outlined"
          sx={{ padding: "0", margin: "0" }}
          style={{ overflowY: "auto", maxHeight: "calc(100vh - 42px)" }}
        >
          <CardContent>
            <Typography
              variant="h3"
              gutterBottom
              sx={{ color: "black", marginTop: "0", fontFamily: "alex2" }}
            >
              المهام
              <Divider className="divider" />
            </Typography>
            {/* filter buttons */}
            <ToggleButtonGroup
              className="buttonGroub"
              value={displayTodosType}
              exclusive
              // onChange={handleAlignment}
              aria-label="text alignment"
              onChange={(e) => {
                setDisplayTodosType(e.target.value);
              }}
            >
              <ToggleButton
                aria-label="right aligned"
                className="button"
                value="notCompleted"
              >
                غير منجز
              </ToggleButton>
              <ToggleButton
                aria-label="centered"
                className="button"
                value="completed"
              >
                منجز
              </ToggleButton>
              <ToggleButton
                aria-label="left aligned"
                className="button"
                value="all"
              >
                الكل
              </ToggleButton>
            </ToggleButtonGroup>
            {/* filter buttons */}
            {/* ============================= */}
            {toDosList.length <= 0 ? (
              <h3 style={{ color: "red", marginTop: "20px" }}>لا يوجد</h3>
            ) : (
              toDosList
            )}
            {/* {toDosList} */}
            {/* to do component */}
            <Stack
              className="make-to-do"
              direction={{ xs: "column", sm: "row" }}
              style={{ position: "relative", bottom: "0" }}
              sx={{ mt: "auto", pt: 2 }}
            >
              <TextField
                className="input"
                id="outlined-basic"
                label="عنوان المهمة"
                value={inputState}
                onChange={(e) => {
                  setInputState(e.target.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault(); // يمنع السلوك الافتراضي لو فيه
                    handelAddTaskClick();
                  }
                }}
                dir="rtl"
                variant="outlined"
                InputLabelProps={{
                  sx: {
                    right: "30px",
                    left: "auto",
                    textAlign: "right",
                    transformOrigin: "top right"
                  }
                }}
                InputProps={{
                  sx: {
                    "& .MuiOutlinedInput-notchedOutline": {
                      textAlign: "right",
                      direction: "rtl"
                    }
                  }
                }}
              />
              <Button
                variant="contained"
                color="error"
                disabled={inputState === "" ? true : false}
                onClick={() => {
                  handelAddTaskClick();
                }}
              >
                اضافة مهمة
              </Button>
            </Stack>

            {/* to do component */}
          </CardContent>
        </Card>
      </Container>
      <Dialog
        dir="ltr"
        open={open}
        onClose={() => {
          setOpen(false);
        }}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"هل انت متأكد من رغبتك في الحذف ؟   "}
        </DialogTitle>
        <DialogContent></DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              setOpen(false);
            }}
          >
            إغلاق
          </Button>
          <Button
            onClick={() => {
              handelDeleteModal();
            }}
            autoFocus
          >
            نعم قم بالحذف
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog open={openFormDialog} onClose={handleClose}>
        <DialogTitle dir="rtl">هل أنت متأكد من رغبتك في التعديل ؟</DialogTitle>
        <DialogContent sx={{ paddingBottom: 0, left: 0 }}>
          <form>
            <TextField
              dir="rtl"
              style={{ textAlign: "right", right: 0, left: "auto" }}
              autoFocus
              required
              margin="dense"
              id="name"
              name="email"
              label="تعديل المهمه"
              type="text"
              fullWidth
              variant="standard"
              value={formDialogInput}
              onChange={(e) => {
                setFormDialogInput(e.target.value);
              }}
              InputLabelProps={{
                style: { textAlign: "right", right: 0, left: "auto" }
              }}
            />
            <TextField
              dir="rtl"
              style={{ textAlign: "right", right: 0, left: "auto" }}
              autoFocus
              required
              margin="dense"
              id="namee"
              name="email"
              label="تفاصيل المهمه"
              type="text"
              fullWidth
              variant="standard"
              value={formDialogDetailsInput}
              onChange={(e) => {
                setFotmDialogDetailsInput(e.target.value);
              }}
              InputLabelProps={{
                style: { textAlign: "right", right: 0, left: "auto" }
              }}
            />
            <DialogActions>
              <Button onClick={handleClose}>لا</Button>
              <Button
                type="submit"
                onClick={() => {
                  edit();
                  handelToast("تم التعديل بنجاح");
                }}
              >
                نعم, قم بالتعديل
              </Button>
            </DialogActions>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
  function handleClose() {
    setOpenFormDialog(false);
    setFormDialogInput("");
    setFotmDialogDetailsInput("");
  }
  function handelAddTaskClick() {
    dispatch({
      type: "add",
      payload: {
        inputState: inputState
      }
    });
    setInputState("");
    handelToast("تمت الاضافة بنجاح");
  }

  function handelDeleteModal(id) {
    dispatch({
      type: "delete",
      payload: {
        taskToDeleteId: taskToDeleteId,
        id: id
      }
    });
    if (typeof id === "string") {
      setTaskToDeleteId(id);
      setOpen(true);
    } else {
      setOpen(false);
      handelToast("تم الحذف بنجاح");
    }
  }

  function edit(id) {
    dispatch({
      type: "edit",
      payload: {
        setTaskEditId: setTaskEditId,
        setFormDialogInput: setFormDialogInput,
        formDialogDetailsInput: formDialogDetailsInput,
        setFotmDialogDetailsInput: setFotmDialogDetailsInput,
        setOpenFormDialog: setOpenFormDialog,
        formDialogInput: formDialogInput,
        id: id,
        taskEditId: taskEditId
      }
    });
    if (typeof id === "string") {
      setTaskEditId(id);
      setOpenFormDialog(true);
      let taskEdit = todosState.find((e) => e.id === id);
      setFormDialogInput(taskEdit.title);
      setFotmDialogDetailsInput(taskEdit.details);
    } else {
      setFotmDialogDetailsInput("");
      setFormDialogInput("");
      setOpenFormDialog(false);
    }
  }
}
