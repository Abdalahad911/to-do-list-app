import { createContext, useContext, useState } from "react";
import MySnackBar from "../components/MySnackBar";
export let toastContext = createContext();

export let ToastProvider = ({ children }) => {
  let [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);

  return (
    <toastContext.Provider value={showHideToast}>
      <>
        <MySnackBar open={open} message={message} setOpen={setOpen} />
        {children}
      </>
    </toastContext.Provider>
  );
  function showHideToast(message) {
    setMessage(message);
    setOpen(true);
    setTimeout(() => {
      setOpen(false);
    }, 2000);
  }
};

export const useToast = () => {
  return useContext(toastContext);
};
