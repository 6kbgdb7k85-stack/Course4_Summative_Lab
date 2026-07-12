import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import ProjectCard from "../components/ProjectCard";
import { beforeEach, expect, test, vi } from "vitest";

const deleteProjectMock = vi.fn();

describe("ProjectCard component", () => {
  beforeEach(() => {
    render(<ProjectCard project={{ name: "test name", description: "test desc" }} deleteProject={deleteProjectMock} />);
  });

  test("renders properly", () => {
    expect(screen.getByTestId('project-card')).toBeInTheDocument();
    expect(screen.getByText('test name')).toBeInTheDocument();
    expect(screen.getByText('test desc')).toBeInTheDocument();
  });

  test("delete button removes project",()=>{
    const deleteButton = screen.getByText('X');
    fireEvent.click(deleteButton)
    expect(deleteProjectMock).toHaveBeenCalled()
  })
});
