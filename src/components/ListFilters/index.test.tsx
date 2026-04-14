import { fireEvent, render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import ListFilters from "./index";

describe("Testing List Filters", () => {
  it("check if title is being rendered", () => {
    const onSubmit = vi.fn();
    render(<ListFilters onSubmit={onSubmit} />);
    const filterHeader = screen.getByText("Quick Filters");
    expect(filterHeader).toBeInTheDocument();
  });

  it("check if title is being rendered", () => {
    const onSubmit = vi.fn();
    render(<ListFilters onSubmit={onSubmit} />);
    const filterHeader = screen.getByText("Quick Filters");
    expect(filterHeader).toBeInTheDocument();
  });

  it("check if on submit is getting called when submit button is clicked", () => {
    const onSubmit = vi.fn();
    render(<ListFilters onSubmit={onSubmit} />);
    const submitButton = screen.getByTestId("submit-filters");
    fireEvent.click(submitButton);
    expect(submitButton).toBeInTheDocument();
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it("check if on submit is getting called when submit button is clicked", () => {
    const onSubmit = vi.fn();
    render(<ListFilters onSubmit={onSubmit} />);
    const inputText = screen.getByRole("textbox");
    const selectButtons = screen.getAllByRole("combobox");

    expect(inputText).toBeInTheDocument();
    expect(inputText).toHaveAttribute("type", "text");
    expect(inputText).toHaveAttribute(
      "placeholder",
      "Insert Digimon Name here",
    );

    expect(selectButtons).toHaveLength(3);

    expect(selectButtons[0]).toBeInTheDocument();

    expect(selectButtons[1]).toBeInTheDocument();

    expect(selectButtons[2]).toBeInTheDocument();

    const optionAttribute = selectButtons[0].getElementsByTagName("option")[0];
    expect(optionAttribute).toHaveTextContent("Select an attribute");

    const optionColor = selectButtons[1].getElementsByTagName("option")[0];
    expect(optionColor).toHaveTextContent("Select a color");

    const optionType = selectButtons[2].getElementsByTagName("option")[0];
    expect(optionType).toHaveTextContent("Select a card type");
  });
});
