import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { grey } from "@mui/material/colors";
import { useState } from "react";

export default function ButtonGroups({ taskStatus, setTaskStatus }) {
  return (
    <Stack
      spacing={2}
      alignItems="center"
      sx={{ alignItems: "start" }}
      className="button-groups"
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          "& > *": {
            m: 1,
          },
        }}
      >
        <ButtonGroup variant="outlined" aria-label="Basic button group">
          <Button
            color="grey"
            className={`${
              taskStatus === "unchecked" && "checked-button"
            } toggle-button`}
            onClick={() => setTaskStatus("unchecked")}
          >
            غير منجز
          </Button>
          <Button
            color="grey"
            className={`${
              taskStatus === "checked" && "checked-button"
            } toggle-button`}
            onClick={() => setTaskStatus("checked")}
          >
            منجز
          </Button>
          <Button
            color="grey"
            className={`${
              taskStatus === "all" && "checked-button"
            } toggle-button`}
            onClick={() => setTaskStatus("all")}
          >
            الكل
          </Button>
        </ButtonGroup>
      </Box>
    </Stack>
  );
}
