import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import InfoBox from "./index";

describe("Testing Info Box", () => {
  const mockProps = {
    id: "1",
    name: "Agumon",
    level: 3,
    type: "Dragon",
    attribute: "Vaccine",
    alt_effect: "",
    artist: null,
    color: "",
    color2: null,
    date_added: "",
    digi_type: "",
    digi_type2: null,
    digi_type3: null,
    digi_type4: null,
    dp: 0,
    evolution_cost: 0,
    evolution_color: null,
    evolution_level: null,
    form: null,
    link_dp: null,
    link_requirements: "",
    main_effect: "",
    play_cost: 0,
    pretty_url: "",
    rarity: "",
    series: "",
    set_name: [],
    source_effect: "",
    stage: null,
    tcgplayer_id: 0,
    tcgplayer_name: "",
    xros_req: "",
  };

  it("renders the Digimon TCG image with correct src", () => {
    render(<InfoBox color3={null} color4={null} {...mockProps} />);
    const image = screen.getByAltText(mockProps.name);
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute(
      "src",
      "https://images.digimoncard.io/images/cards/" + mockProps.id + ".jpg",
    );
  });
});
