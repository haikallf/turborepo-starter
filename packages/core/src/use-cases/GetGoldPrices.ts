import { GoldPrice } from "../entities/GoldPrice";

export interface GetGoldPricesUseCase {
  execute(): Promise<GoldPrice[]>;
}

export class GetGoldPrices implements GetGoldPricesUseCase {
  async execute(): Promise<GoldPrice[]> {
    // Mock implementation for now
    return [
      { karat: "24K", pricePerGram: 100, lastUpdated: new Date().toISOString() },
      { karat: "22K", pricePerGram: 90, lastUpdated: new Date().toISOString() },
    ];
  }
}
