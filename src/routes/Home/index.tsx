import { useEffect, useState } from "react";
import { useDigimon } from "../../hooks/useDigimon";
import InfoBox from "../../components/InfoBox";
import styles from "./index.module.css";

import type { IDigimonCard } from "../../interface/types";
export default function Home() {
  const { getDigimonData } = useDigimon();
  const [digimonOfTheDay, setDigimon] = useState<IDigimonCard>();

  useEffect(() => {
    getDigimonData({ name: "Alphamon" }).then((data) => {
      if (data) {
        setDigimon(data[0]);
      }
    });
  }, []);

  return (
    <div className={styles["homeContainer"]}>
      <section className={styles["randomContainer"]}>
        <h3>Card of the Day</h3>
        {digimonOfTheDay && <InfoBox {...digimonOfTheDay} />}
      </section>
    </div>
  );
}
