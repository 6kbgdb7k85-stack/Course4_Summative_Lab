import React from "react";
import { render, screen } from "@testing-library/react";
import App from "../App";
import { beforeEach, expect } from "vitest";

describe("App", () => {
  beforeEach(() => {
    render(<App />);
  });
  test("renders without crashing", () => {
    expect(screen.getByTestId("app-root")).toBeInTheDocument();
  });
});
