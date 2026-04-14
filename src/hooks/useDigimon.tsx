import { useState } from "react";
import { httpClient } from "../utils/httpClient";
import type { IDigimonCard } from "../interface/types";

export const useDigimon = () => {
  const [digimon, setDigimon] = useState<IDigimonCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const filterUniqueDigimon = (cards: IDigimonCard[]): IDigimonCard[] => {
    const seen = new Set<string>();
    return cards.filter((card) => {
      if (seen.has(card.id)) {
        return false;
      }
      seen.add(card.id);
      return true;
    });
  };

  const getDigimonData = async ({
    name = "",
    attribute,
    color,
    type,
    card,
  }: {
    name?: string;
    attribute?: string;
    color?: string;
    type?: string;
    card?: string;
  }) => {
    try {
      const response = await httpClient.get("/search", {
        params: {
          n: name,
          attribute: attribute,
          color: color,
          type: type,
          card,
        },
      });
      const filtered = filterUniqueDigimon(response.data);
      return filtered;
    } catch (err) {
      setError(err instanceof Error ? err : new Error(String(err)));
      setLoading(false);
    }
  };

  const getDigimonListData: () => Promise<IDigimonCard[]> = async () => {
    try {
      const response = await httpClient.get("/getAllCards");
      const set = new Set<IDigimonCard>(response.data);

      setDigimon([...set]);
      setLoading(false);

      return response.data;
    } catch (err) {
      setError(err instanceof Error ? err : new Error(String(err)));
      setLoading(false);
    }
  };

  return {
    digimon,
    loading,
    error,
    getDigimonData,
    getDigimonListData,
  };
};
