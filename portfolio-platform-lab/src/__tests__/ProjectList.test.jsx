import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import ProjectList from "../components/ProjectList";
import { beforeEach, expect, test } from "vitest";
import { defaultProjects } from "../data/defaultProjects";

describe("ProjectList", () => {
  beforeEach(() => {
    render(<ProjectList projects={defaultProjects}/>);
  });

  test("renders without crashing", () => {
    expect(screen.getByTestId('project-list')).toBeInTheDocument();
  });

  test("renders list of projects",()=>{
    expect(screen.getAllByTestId('project-card').length).toBeGreaterThan(0);
  })

  test("searches for projects with a name or description matching the input search string",()=>{
    const searchField = screen.getByTestId('searchField')
    fireEvent.change(searchField,{target:{value:'1'}});
    expect(screen.queryByText('Project 2')).not.toBeInTheDocument();
  })

});
