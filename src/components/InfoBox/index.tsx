import "./index.module.css";
import { IDigimonAtributeColor } from "../../interface/atributes";
import type { IDigimonCard } from "../../interface/types.tsx";
import styles from "./index.module.css";

export default function InfoBox(digimon: IDigimonCard) {
  const {
    id,
    name,
    level,
    digi_type,
    play_cost,
    attribute,
    color,
    main_effect,
  } = digimon;
  return (
    <div className={styles["infoContainer"]}>
      <div className={styles["infoDetailsContainer"]}>
        <div className={styles["infoImage"]}>
          <img
            src={"https://images.digimoncard.io/images/cards/" + id + ".jpg"}
            alt={name}
          />
        </div>
        <div className={styles["infoDetails"]}>
          <span>
            <strong>Name:</strong> {name}
          </span>
          <span>
            <strong>ID:</strong> {id}
          </span>
          <span>
            <strong>Play Cost:</strong> {play_cost}
          </span>
          <span>
            <strong>Color:</strong> {color}
          </span>
          <span>
            <strong>Level:</strong> {level}
          </span>
          <span>
            <strong>Type:</strong> {digi_type}
          </span>

          <span>
            <strong>Attribute:</strong>
            <div
              className={styles["infoLine"]}
              style={{ backgroundColor: IDigimonAtributeColor.get(attribute) }}>
              {attribute}
            </div>
          </span>

          <div className={styles["infoEffect"]}>{main_effect}</div>
        </div>
      </div>
    </div>
  );
}
