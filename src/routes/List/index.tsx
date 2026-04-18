"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useDigimon } from "../../hooks/useDigimon";

import styles from "./index.module.css";
import ListItem from "../../components/ListItem";
import ListFilters from "../../components/ListFilters";
import type { DigimonCardSearchQuery } from "../../interface/types";
import { useNavigate } from "react-router-dom";

export default function List() {
  const navigate = useNavigate();

  const [pageSize, setPageSize] = useState<number>(20);

  const { allDigimon, executeSearch, fetchAll, isFetchingAll } = useDigimon();

  useEffect(() => {
    if (!allDigimon) fetchAll();
  }, []);

  const updateDigimonList = useCallback(
    (filter: DigimonCardSearchQuery) => {
      executeSearch(filter);
    },
    [executeSearch],
  );

  const clickedItem = useCallback(
    (id: string) => {
      navigate(`/details/${id}`);
    },
    [navigate],
  );

  const displayList = useMemo(() => {
    return allDigimon ? allDigimon.slice(0, pageSize) : [];
  }, [allDigimon, pageSize]);

  return (
    <div className={styles["listContainer"]}>
      <>
        <ListFilters onSubmit={updateDigimonList} />

        <div className={styles["listPageSize"]}>
          <label>Page Size:</label>
          <select
            name="page-size"
            id="page-size"
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}>
            <option value="20">20</option>
            <option value="40">40</option>
            <option value="60">60</option>
            <option value="100">100</option>
          </select>
        </div>

        {isFetchingAll ? (
          <h2>Loading Digimon...</h2>
        ) : displayList.length > 0 ? (
          <div className={styles["digimonList"]}>
            {displayList.map(
              ({ name, cardnumber }: { name: string; cardnumber: string }) => (
                <ListItem
                  key={name}
                  name={name}
                  cardNumber={cardnumber}
                  onClick={clickedItem}
                />
              ),
            )}
          </div>
        ) : (
          <h2>No Digimon Card was found</h2>
        )}
      </>
    </div>
  );
}
