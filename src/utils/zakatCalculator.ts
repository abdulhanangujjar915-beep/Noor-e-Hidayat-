import { ZakatAssets, ZakatCalculationResult } from '../types';

export type { ZakatAssets, ZakatCalculationResult };

export const GOLD_NISAB_GRAMS = 87.48; // 7.5 Tolas
export const SILVER_NISAB_GRAMS = 612.36; // 52.5 Tolas

// Default estimated rates (can be customized by user in UI)
export const DEFAULT_RATES = {
  PKR: { goldPerGram: 24500, silverPerGram: 310, currencySymbol: 'Rs' },
  USD: { goldPerGram: 88, silverPerGram: 1.15, currencySymbol: '$' },
  SAR: { goldPerGram: 330, silverPerGram: 4.3, currencySymbol: 'SAR' },
  AED: { goldPerGram: 325, silverPerGram: 4.2, currencySymbol: 'AED' },
  GBP: { goldPerGram: 70, silverPerGram: 0.92, currencySymbol: '£' },
  EUR: { goldPerGram: 82, silverPerGram: 1.05, currencySymbol: '€' },
  INR: { goldPerGram: 7400, silverPerGram: 95, currencySymbol: '₹' },
};

export function calculateZakat(
  assets: ZakatAssets,
  nisabStandard: 'silver' | 'gold' = 'silver'
): ZakatCalculationResult {
  const goldValue = (assets.goldGrams || 0) * (assets.goldRatePerGram || 0);
  const silverValue = (assets.silverGrams || 0) * (assets.silverRatePerGram || 0);
  const cashTotal = (assets.cashInHand || 0) + (assets.bankBalance || 0);
  const businessStock = assets.businessGoods || 0;
  const investments = assets.sharesAndInvestments || 0;
  const receivables = assets.moneyOwedToYou || 0;
  const other = assets.otherAssets || 0;

  const totalAssets =
    goldValue +
    silverValue +
    cashTotal +
    businessStock +
    investments +
    receivables +
    other;

  const totalLiabilities =
    (assets.debtsOwed || 0) + (assets.immediateBills || 0);

  const netZakatableWealth = Math.max(0, totalAssets - totalLiabilities);

  const goldNisabValue = GOLD_NISAB_GRAMS * (assets.goldRatePerGram || 0);
  const silverNisabValue = SILVER_NISAB_GRAMS * (assets.silverRatePerGram || 0);

  const thresholdToCompare =
    nisabStandard === 'silver' ? silverNisabValue : goldNisabValue;

  const isEligibleForZakat =
    thresholdToCompare > 0 && netZakatableWealth >= thresholdToCompare;

  const zakatDue = isEligibleForZakat ? netZakatableWealth * 0.025 : 0;

  return {
    totalAssets: Math.round(totalAssets),
    totalLiabilities: Math.round(totalLiabilities),
    netZakatableWealth: Math.round(netZakatableWealth),
    goldNisabValue: Math.round(goldNisabValue),
    silverNisabValue: Math.round(silverNisabValue),
    isEligibleForZakat,
    nisabStandardUsed: nisabStandard,
    zakatDue: Math.round(zakatDue),
    calculationDate: new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  };
}
