import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Typography,
} from "@mui/material";
import React from "react";

function ProjectCard({
  project,
  deleteProject = () => {
    console.error("deleteProject missing");
  },
  hidden,
}) {
  return (
    <>
      {!hidden ? (
        <Card data-testid="project-card" className="margin-bottom">
          <CardHeader
            title={project?.name}
            action={
              <Button
                onClick={() => deleteProject(project.index)}
                color="error"
              >
                X
              </Button>
            }
            sx={{
              bgcolor:'info.main'
            }}
          />
          <CardContent sx={{
            bgcolor:'primary.main',
          }}>
            <Typography>{project?.description}</Typography>
          </CardContent>
        </Card>
      ) : (
        <></>
      )}
    </>
  );
}

export default ProjectCard;
