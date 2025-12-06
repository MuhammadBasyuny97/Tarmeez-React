import { Stack, Button, TextField } from "@mui/material";

export default function AddTaskComponent({
  inputValue,
  inputChangeHandler,
  handleAddTask,
}) {
  return (
    <Stack direction={"row"} spacing={1} sx={{ width: "100%", margin: "10px" }}>
      <Button
        variant="contained"
        sx={{ background: "#940808ff", width: "30%" }}
        onClick={handleAddTask}
        disabled={!inputValue}
      >
        إضافة
      </Button>
      <TextField
        id="outlined-basic"
        label="عنوان مهمة"
        value={inputValue}
        variant="outlined"
        sx={{ flex: 1 }}
        onChange={(e) => inputChangeHandler(e)}
      />
    </Stack>
  );
}
