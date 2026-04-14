import type { IListItemProps } from "./types";
import "./index.module.css";
import styles from "./index.module.css";

export default function ListItem({
  name,
  cardNumber,
  onClick,
}: IListItemProps) {
  return (
    <div
      className={styles["listItemContainer"]}
      onClick={() => onClick(cardNumber)}>
      <img
        src={
          "https://images.digimoncard.io/images/cards/" + cardNumber + ".jpg"
        }
        alt={name}
      />
      <small data-testid="card-name">{name}</small>
      <strong data-testid="card-number">{cardNumber}</strong>
    </div>
  );
}
