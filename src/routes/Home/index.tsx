import { useDigimon } from "../../hooks/useDigimon";
import InfoBox from "../../components/InfoBox";
import styles from "./index.module.css";
import { useEffect } from "react";

export default function Home() {
  const { digimon: digimonOfTheDay, executeSearch } = useDigimon();

  console.log(digimonOfTheDay);

  useEffect(() => {
    executeSearch({ card: "BT1-084" });
  }, []);

  return (
    <div className={styles["homeContainer"]}>
      <section className={styles["randomContainer"]}>
        <h3>Card of the Day</h3>
        {digimonOfTheDay && <InfoBox {...digimonOfTheDay[0]} />}
      </section>
    </div>
  );
}
