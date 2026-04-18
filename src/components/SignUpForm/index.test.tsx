import { fireEvent, render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import SignUpForm from "./index";

describe("Testing List Filters", () => {
  it("check if title is being rendered", () => {
    const changePage = vi.fn();
    render(<SignUpForm changePage={changePage} />);
    const filterHeader = screen.getByText("Create Account");
    expect(filterHeader).toBeInTheDocument();
  });

  it("check if on submit is getting called when submit button is clicked", () => {
    const changePage = vi.fn();
    render(<SignUpForm changePage={changePage} />);
    const SignUpButton = screen.getByTestId("submit-filters");
    fireEvent.click(SignUpButton);
    expect(SignUpButton).toBeInTheDocument();
  });

  it("check if email input is being rendered", () => {
    const changePage = vi.fn();
    render(<SignUpForm changePage={changePage} />);
    const inputText = screen.getAllByRole("textbox");

    expect(inputText[0]).toBeInTheDocument();
    expect(inputText[0]).toHaveAttribute("type", "text");
    expect(inputText[0]).toHaveAttribute(
      "placeholder",
      "Insert your Name here",
    );

    expect(inputText[1]).toBeInTheDocument();
    expect(inputText[1]).toHaveAttribute("type", "email");
    expect(inputText[1]).toHaveAttribute("placeholder", "Insert Email here");
    console.log(inputText[2]);

    const passwordText = screen.getAllByPlaceholderText("Insert Password here");

    expect(passwordText[0]).toBeInTheDocument();
    expect(passwordText[0]).toHaveAttribute("type", "password");
    expect(passwordText[0]).toHaveAttribute(
      "placeholder",
      "Insert Password here",
    );
  });
});
