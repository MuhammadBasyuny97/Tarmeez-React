import { createContext, useState, useContext } from "react";
import Snackbar from "../components/SnackBar";

const ToastContext = createContext({});

function ToastProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  function setShowHideToast(message) {
    setOpen(true);
    setMessage(message);
    setTimeout(() => setOpen(false), 2000);
  }
  return (
    <ToastContext.Provider value={{ setShowHideToast }}>
      <Snackbar open={open} message={message} />
      {children}
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);

export default ToastProvider;
