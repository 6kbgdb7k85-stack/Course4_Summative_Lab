import { Box, Container, IconButton, InputAdornment, TextField } from "@mui/material";
import React, { useState } from "react";
import ProjectCard from "./ProjectCard";
import { defaultProjects } from "../data/defaultProjects";
import AddProjectForm from "./AddProjectForm";
import ClearRoundedIcon from '@mui/icons-material/ClearRounded';

function ProjectList() {
  const [projects, setProjects] = useState(defaultProjects);
  const [searchString,setSearchString]=useState('')

  function addProject(project) {
    setProjects((prevState) => [...prevState, project]);
    setSearchString('');
  }

  function deleteProject(projectIndex) {
    const newProjectList=[...projects]
    newProjectList.splice(projectIndex,1);
    setProjects(newProjectList)
  }

  function getHidden(project){
    if(searchString===''||project.name.toLowerCase().includes(searchString.toLowerCase())||project.description.toLowerCase().includes(searchString.toLowerCase())){
      return false
    }else{
      return true;
    }
  }

  return (
    <>
      <AddProjectForm addProject={addProject} />
      <Box data-testid="project-list" id="project-list" sx={{bgcolor:'text.disabled'}}>
        <TextField
        fullWidth
        placeholder="Enter Search text..."
        value={searchString}
        onChange={(e)=>setSearchString(e.target.value)}
        slotProps={{input:{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={()=>setSearchString('')}>
                <ClearRoundedIcon/>
              </IconButton>
            </InputAdornment>
          ),
        },
        htmlInput:{'data-testid':'searchField'}
      }}
        />
        {projects?.map((project,index) => (
            <ProjectCard
              key={`project-${index}`}
              project={{...project,index}}
              deleteProject={deleteProject}
              hidden={getHidden(project)}
            />
        ))}
      </Box>
    </>
  );
}

export default ProjectList;
