import { fireEvent, render, screen } from "@testing-library/react";
import AddProjectForm from "../components/AddProjectForm";
import { beforeEach, expect, test, vi } from "vitest";

describe("AddProjectForm", () => {
  let addProjectMock;
  beforeEach(() => {
    addProjectMock = vi.fn();
    render(<AddProjectForm addProject={addProjectMock} />);
  });
  test("should render the form", () => {
    expect(screen.getByRole("form")).toBeInTheDocument();
    expect(screen.getByTestId("name-input")).toBeInTheDocument();
    expect(screen.getByTestId("description-input")).toBeInTheDocument();
  });

  test("should call addProject onSubmit", () => {
    const form = screen.getByRole("form");
    fireEvent.submit(form);
    expect(addProjectMock).toHaveBeenCalled();
  });

  test("changes to form should update state", () => {
    const nameInput = screen.getByTestId("name-input");
    const descriptionInput = screen.getByTestId("description-input");
    fireEvent.change(nameInput, { target: { value: "Test Project" } });
    fireEvent.change(descriptionInput, {
      target: { value: "Test Description" },
    });

    expect(nameInput.value).toBe("Test Project");
    expect(descriptionInput.value).toBe("Test Description");
  });

  test("shouldn't submit empty form", () => {
    const submitButton = screen.getByText("Add Project");
    fireEvent.click(submitButton);
    expect(addProjectMock).not.toHaveBeenCalled();
  });
});
