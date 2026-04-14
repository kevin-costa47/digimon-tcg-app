"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useDigimon } from "../../hooks/useDigimon";

import styles from "./index.module.css";
import ListItem from "../../components/ListItem";
import ListFilters from "../../components/ListFilters";
import type { IDigimonCard } from "../../interface/types";
import { useNavigate } from "react-router-dom";

export default function List() {
  const { getDigimonData } = useDigimon();
  const [digimonList, setDigimonList] = useState<IDigimonCard[]>([]);
  const [pageSize, setPageSize] = useState<number>(20);

  const navigate = useNavigate();

  useEffect(() => {
    getDigimonData({}).then((data) => {
      if (data) {
        setDigimonList(data || []);
      }
    });
  }, []);

  const updateDigimonList = useCallback(
    (filter: {
      name: string;
      attribute: string;
      color: string;
      type: string;
    }) => {
      getDigimonData({
        name: filter.name,
        attribute: filter.attribute,
        color: filter.color,
        type: filter.type,
      }).then((data) => {
        if (data) {
          setDigimonList(data);
        } else {
          setDigimonList([]);
        }
      });
    },
    [getDigimonData],
  );

  const clickedItem = useCallback(
    (id: string) => {
      navigate(`/details/${id}`);
    },
    [navigate],
  );

  const filteredDigimonList = useMemo(() => {
    return digimonList.slice(0, pageSize);
  }, [digimonList, pageSize]);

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

        {digimonList.length > 0 ? (
          <div className={styles["digimonList"]}>
            {filteredDigimonList.map(({ name, id }: IDigimonCard) => (
              <ListItem
                key={id}
                name={name}
                cardNumber={id}
                onClick={clickedItem}
              />
            ))}
          </div>
        ) : (
          <h2>No Digimon Card was found</h2>
        )}
      </>
    </div>
  );
}
