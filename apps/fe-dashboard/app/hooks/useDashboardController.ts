import { useState, useEffect } from 'react';
import { GetGoldPrices, GoldPrice, ApiConfiguration, ApiVersion } from '@repo/core';

export const useDashboardController = () => {
  const [prices, setPrices] = useState<GoldPrice[]>([]);

  useEffect(() => {
    const fetchPrices = async () => {
      const config = new ApiConfiguration({
        baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || '',
        version: ApiVersion.V2,
      });
      const useCase = new GetGoldPrices(config);
      const result = await useCase.execute();
      setPrices(result);
    };
    fetchPrices();
  }, []);

  return { prices };
};
