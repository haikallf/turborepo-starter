import { useState, useEffect } from 'react';
import { GetGoldPrices, GoldPrice } from '@repo/core';

export const useDashboardController = () => {
  const [prices, setPrices] = useState<GoldPrice[]>([]);

  useEffect(() => {
    // In a real dashboard, this might fetch different data or use a different use case
    const fetchPrices = async () => {
      const useCase = new GetGoldPrices();
      const result = await useCase.execute();
      setPrices(result);
    };
    fetchPrices();
  }, []);

  return { prices };
};
