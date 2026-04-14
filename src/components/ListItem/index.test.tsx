import { fireEvent, render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import ListItem from "./index";

describe("Testing List Item", () => {
  it("should render correctly", () => {
    const onClick = vi.fn();
    render(<ListItem name="Agumon" cardNumber="BT-01" onClick={onClick} />);
    expect(screen.getByTestId("card-name")).toHaveTextContent("Agumon");
    expect(screen.getByTestId("card-number")).toHaveTextContent("BT-01");

    expect(screen.getByAltText("Agumon")).toHaveAttribute(
      "src",
      "https://images.digimoncard.io/images/cards/BT-01.jpg",
    );
  });

  it("check if onClick is getting called", () => {
    const onClick = vi.fn();
    render(<ListItem name="Agumon" cardNumber="BT-01" onClick={onClick} />);
    expect(screen.getByTestId("card-name")).toHaveTextContent("Agumon");
    expect(screen.getByTestId("card-number")).toHaveTextContent("BT-01");

    expect(screen.getByAltText("Agumon")).toHaveAttribute(
      "src",
      "https://images.digimoncard.io/images/cards/BT-01.jpg",
    );

    fireEvent.click(screen.getByTestId("card-name"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
