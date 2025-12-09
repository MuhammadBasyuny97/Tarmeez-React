import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";

// Hooks
import { useContext } from "react";
import { TasksContext } from "../contexts/TasksContext";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function DeleteDialog({
  showDeleteDialog,
  setShowDeleteDialog,
  task,
}) {
  const { handleDeleted } = useContext(TasksContext);

  // Event Handlers
  function onCloseDeleteHandler() {
    setShowDeleteDialog(false);
  }

  function handleCloseDeleteConfirm() {
    setShowDeleteDialog(false);
  }
  function handleConfirmDelete() {
    setShowDeleteDialog(false);
    handleDeleted(task.id);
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
