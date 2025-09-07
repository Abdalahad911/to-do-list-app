import Button from "@mui/material/Button";
import Snackbar, { SnackbarCloseReason } from "@mui/material/Snackbar";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import * as React from "react";
import Alert from "@mui/material/Alert";
import { createPortal } from "react-dom";
export default function SimpleSnackbar({ open, setOpen, message }) {
  const action = (
    <React.Fragment>
      <IconButton
        size="small"
        aria-label="close"
        color="inherit"
        onClick={() => {
          setOpen(false);
        }}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
    </React.Fragment>
  );

  return createPortal(
    <div>
      <Snackbar
        open={open}
        autoHideDuration={6000}
        onClose={() => {
          setOpen(false);
        }}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        message="Note archived"
        action={action}
        sx={{
          position: "fixed", // ✅ fixed أفضل من absolute عشان التوست يبقى ثابت في الشاشة كلها
          bottom: 20,
          left: "50%",
          zIndex: 1400
        }}
      >
        <Alert
          onClose={() => {
            setOpen(false);
          }}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          {message}
        </Alert>
      </Snackbar>
    </div>, // ✅ هنا فاصلة عشان تكمل البراميتر الأول
    document.body // ✅ البراميتر التاني داخل createPortal صح
  );
}
