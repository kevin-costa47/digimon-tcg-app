import { useParams } from "react-router-dom";
import { useDigimon } from "../../hooks/useDigimon";
import { useEffect, useMemo } from "react";
import styles from "./index.module.css";

export default function Details() {
  const { id } = useParams();
  const { executeSearch, digimon: digimonList, isSearching } = useDigimon();
  const transverseArray = ["", "2", "3", "4"];

  useEffect(() => {
    executeSearch({ card: id });
  }, []);

  const setDigimonDetails = useMemo(() => {
    return digimonList && digimonList.length > 0 ? digimonList[0] : null;
  }, [digimonList]);

  useEffect(() => {
    console.log(setDigimonDetails);
  }, [setDigimonDetails]);

  if (isSearching || !setDigimonDetails) {
    return <div>Loading...</div>;
  }

  return (
    <div className={styles["detailsContainer"]}>
      <h2>{setDigimonDetails?.name}</h2>
      <div
        className={styles["detailsInnerContainer"]}
        id="detailsInnerContainer">
        <div>
          <img
            src={
              "https://tcgplayer-cdn.tcgplayer.com/product/" +
              setDigimonDetails?.tcgplayer_id +
              "_in_600x600.jpg"
            }
            alt={setDigimonDetails?.name}
          />
        </div>
        <div className={styles["detailsInfoContainer"]}>
          <div className={styles["detailsInfoRow"]}>
            <div className={styles["detailsInfoBox"]}>
              <strong>ID: </strong>
              <div> {setDigimonDetails?.id}</div>
            </div>
            {setDigimonDetails?.level && (
              <div className={styles["detailsInfoBox"]}>
                <strong>Level: </strong>
                {setDigimonDetails?.level}
              </div>
            )}
          </div>

          <div className={styles["detailsInfoRow"]}>
            <div className={styles["detailsInfoBox"]}>
              <strong>Rarity: </strong>
              {setDigimonDetails?.rarity}
            </div>
            {setDigimonDetails?.attribute && (
              <div className={styles["detailsInfoBox"]}>
                <strong>Attribute: </strong>
                {setDigimonDetails?.attribute}
              </div>
            )}
          </div>

          <div className={styles["detailsInfoRow"]}>
            <div className={styles["detailsInfoBox"]}>
              <strong>Color: </strong>
              <div>
                {transverseArray.map(
                  (i: string) =>
                    (setDigimonDetails["color" + i] as string | undefined) && (
                      <span key={i}>{setDigimonDetails["color" + i]}</span>
                    ),
                )}
              </div>
            </div>
            {setDigimonDetails?.dp && (
              <div className={styles["detailsInfoBox"]}>
                <strong>DP: </strong>
                {setDigimonDetails?.dp}
              </div>
            )}
          </div>

          <div className={styles["detailsInfoRow"]}>
            {setDigimonDetails?.dp && (
              <div className={styles["detailsInfoBox"]}>
                <strong>Digi Type: </strong>
                <div>
                  {transverseArray.map(
                    (i: string) =>
                      (setDigimonDetails["digi_type" + i] as
                        | string
                        | undefined) && (
                        <span key={i}>
                          {setDigimonDetails["digi_type" + i]}
                        </span>
                      ),
                  )}
                </div>
              </div>
            )}
            <div className={styles["detailsInfoBox"]}>
              <strong>Play Cost: </strong>
              {setDigimonDetails?.play_cost}
            </div>
          </div>

          <div className={styles["detailsInfoBox"]}>
            <strong>Release Date: </strong>
            {setDigimonDetails?.date_added.toLocaleString().slice(0, 10)}
          </div>

          <div className={styles["detailsInfoTextBox"]}>
            <strong>Main Effect: </strong>
            <textarea
              name=""
              id=""
              rows={6}
              value={setDigimonDetails?.main_effect}></textarea>
          </div>

          {setDigimonDetails?.alt_effect && (
            <div className={styles["detailsInfoTextBox"]}>
              <strong>Alt Effect: </strong>
              <textarea
                name=""
                id=""
                rows={2}
                value={setDigimonDetails?.alt_effect}></textarea>
            </div>
          )}

          {setDigimonDetails?.source_effect && (
            <div className={styles["detailsInfoTextBox"]}>
              <strong>Source Effect: </strong>
              <textarea
                name=""
                id=""
                rows={2}
                value={setDigimonDetails?.source_effect}></textarea>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
