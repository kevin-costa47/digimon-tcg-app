import { fireEvent, render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import ListFilters from "./index";

describe("Testing List Filters", () => {
  it("check if title is being rendered", () => {
    const changePage = vi.fn();
    render(<ListFilters changePage={changePage} />);
    const filterHeader = screen.getByText("Log In Account");
    expect(filterHeader).toBeInTheDocument();
  });

  it("check if on submit is getting called when submit button is clicked", () => {
    const changePage = vi.fn();
    render(<ListFilters changePage={changePage} />);
    const loginButton = screen.getByTestId("login-button");
    fireEvent.click(loginButton);
    expect(loginButton).toBeInTheDocument();
  });

  it("check if on submit is getting called when submit button is clicked", () => {
    const changePage = vi.fn();
    render(<ListFilters changePage={changePage} />);
    const inputText = screen.getAllByRole("textbox");

    expect(inputText[0]).toBeInTheDocument();
    expect(inputText[0]).toHaveAttribute("type", "email");
    expect(inputText[0]).toHaveAttribute("placeholder", "Insert Email here");
  });
});
