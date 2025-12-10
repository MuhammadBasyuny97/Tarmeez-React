import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";
import { useToast } from "../contexts/ToastContext";
import { todolistReducer } from "../reducers/todolistReducer";
// Hooks
import { useReducer } from "react";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function DeleteDialog({
  showDeleteDialog,
  setShowDeleteDialog,
  task,
  todosDispatch,
}) {
  const { setShowHideToast } = useToast();

  // Event Handlers
  function onCloseDeleteHandler() {
    setShowDeleteDialog(false);
  }

  function handleCloseDeleteConfirm() {
    setShowDeleteDialog(false);
  }
  function handleConfirmDelete() {
    todosDispatch({ type: "DELETE_TASK", payload: { id: task.id } });
    setShowDeleteDialog(false);
    setShowHideToast("تم حذف المهمة بنجاح");
  }
  return (
    <React.Fragment>
      <Dialog
        style={{ direction: "rtl" }}
        open={showDeleteDialog}
        onClose={onCloseDeleteHandler}
        slots={{
          transition: Transition,
        }}
        keepMounted
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogTitle>هل أنت متأكد من رغبتك في حذف هذه المهمة ؟</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-slide-description">
            لا يمكنك التراجع عن الحذف بعد إتمامه
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDeleteConfirm}>إغلاق </Button>
          <Button onClick={handleConfirmDelete}>نعم قم بالحذف</Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}
