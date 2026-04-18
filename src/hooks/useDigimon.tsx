import { httpClient } from "../utils/httpClient";
import type { DigimonCardSearchQuery } from "../interface/types";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

// const filterUniqueDigimon = (cards: IDigimonCard[]): IDigimonCard[] => {
//   const seen = new Set<string>();
//   return cards.filter((card) => {
//     if (seen.has(card.id)) return false;
//     seen.add(card.id);
//     return true;
//   });
// };
export const useDigimon = () => {
  const [activeFilters, setActiveFilters] =
    useState<DigimonCardSearchQuery | null>(null);
  const [shouldFetchAll, setShouldFetchAll] = useState(false);

  const searchQuery = useQuery({
    queryKey: ["digimonSearch", activeFilters],
    queryFn: async () => {
      const response = await httpClient.get("/search", {
        params: { ...activeFilters },
      });
      return response.data;
    },
    // select: filterUniqueDigimon,
    enabled: activeFilters !== null,
  });

  const allCardsQuery = useQuery({
    queryKey: ["digimonAll"],
    queryFn: async () => {
      const response = await httpClient.get("/getAllCards");
      return response.data;
    },
    enabled: shouldFetchAll, // Manual trigger
  });

  return {
    digimon: searchQuery.data,
    isSearching: searchQuery.isFetching,
    executeSearch: (filters: DigimonCardSearchQuery) => {
      setShouldFetchAll(false); // Disable the "all" state if searching
      setActiveFilters(filters);
    },

    allDigimon: allCardsQuery.data,
    isFetchingAll: allCardsQuery.isFetching,
    fetchAll: () => setShouldFetchAll(true),
  };
};
