import { Box, Button, Container, TextField } from "@mui/material";
import React, { useState } from "react";

const initProject = {
  name: "",
  description: "",
};

export default function AddProjectForm({
  addProject = () => console.log("addProject missing"),
}) {
  const [project, setProject] = useState(initProject);

  function handleChange({ target }) {
    setProject((prevState) => ({ ...prevState, [target.name]: target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
      addProject(project);
      setProject(initProject);
  }

  return (
    <Box sx={{
      bgcolor:'text.disabled',
    }} className="margin-bottom">
      <form role="form" onSubmit={handleSubmit}>
        <TextField
          required
          name="name"
          value={project.name}
          onChange={(e) => handleChange(e)}
          label="Name"
          id="name"
          variant="outlined"
          slotProps={{htmlInput:{'data-testid':'name-input'}}}
        />
        <TextField
          required
          name="description"
          value={project.description}
          onChange={(e) => handleChange(e)}
          label="Description"
          id="description"
          multiline
          variant="outlined"
          slotProps={{htmlInput:{'data-testid':'description-input'}}}
        />
        <Button color="info" type="submit">
          Add Project
        </Button>
      </form>
    </Box>
  );
}
