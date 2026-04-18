import { useEffect, useState, type FormEvent } from "react";

import { digimonApi } from "../../utils/httpClient";
import styles from "./index.module.css";
import Button from "../Button";
import type { DigimonCardSearchQuery } from "../../interface/types";

export default function ListFilters({
  onSubmit,
}: {
  onSubmit: (filter: DigimonCardSearchQuery) => void;
}) {
  const [filters, setFilters] = useState<{
    attributes: string[];
    colors: string[];
    types: string[];
  } | null>(null);

  useEffect(() => {
    digimonApi.get("/api/filters").then((response) => {
      setFilters(response.data);
    });
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const n = formData.get("name") as string;
    const attribute = formData.get("attribute") as string;
    const color = formData.get("color") as string;
    const type = formData.get("type") as string;

    onSubmit({ n, attribute, color, type });
  }

  return (
    <div className={styles["listFilterContainer"]}>
      <h2>Quick Filters</h2>
      <form
        className={styles["formContainer"]}
        onSubmit={(event) => handleSubmit(event)}>
        <div className={styles["formColumn"]}>
          <div className={styles["formInput"]}>
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Insert Digimon Name here"
            />
          </div>
          <div className={styles["formInput"]}>
            <label htmlFor="attribute">Attribute:</label>
            <select name="attribute" id="attribute">
              <option value="">Select an attribute</option>
              {filters?.attributes.map((attribute) => (
                <option key={attribute} value={attribute}>
                  {attribute}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className={styles["formColumn"]}>
          <div className={styles["formInput"]}>
            <label htmlFor="color">Color:</label>
            <select name="color" id="color">
              <option value="">Select a color</option>
              {filters?.colors.map((attribute) => (
                <option key={attribute} value={attribute}>
                  {attribute}
                </option>
              ))}
            </select>
          </div>
          <div className={styles["formInput"]}>
            <label htmlFor="type">Card Type:</label>
            <select name="type" id="type">
              <option value="">Select a card type</option>
              {filters?.types.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <Button data-testid="submit-filters" type="submit">
            Search
          </Button>
        </div>
      </form>
    </div>
  );
}
