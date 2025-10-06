type Currency = 'USD' | 'EUR' | 'BTC' | 'ETH' | 'LTRY';

// Mock exchange rates (in production, these would come from an API)
const exchangeRates = {
  USD: 1,
  EUR: 0.92,
  BTC: 0.000024,
  ETH: 0.00041,
  LTRY: 0.85
};

export const convertCurrency = (amount: number, fromCurrency: Currency = 'USD', toCurrency: Currency): number => {
  if (fromCurrency === toCurrency) return amount;
  
  // Convert from source currency to USD first
  const usdAmount = amount / exchangeRates[fromCurrency];
  
  // Then convert from USD to target currency
  return usdAmount * exchangeRates[toCurrency];
};

export const formatCurrency = (amount: number, currency: Currency): string => {
  const convertedAmount = convertCurrency(amount, 'USD', currency);
  
  switch (currency) {
    case 'USD':
      return `$${convertedAmount.toFixed(2)}`;
    case 'EUR':
      return `€${convertedAmount.toFixed(2)}`;
    case 'BTC':
      return `₿${convertedAmount.toFixed(6)}`;
    case 'ETH':
      return `Ξ${convertedAmount.toFixed(4)}`;
    case 'LTRY':
      return `${convertedAmount.toFixed(2)} LTRY`;
    default:
      return `$${convertedAmount.toFixed(2)}`;
  }
};

export const getCurrencySymbol = (currency: Currency): string => {
  switch (currency) {
    case 'USD': return '$';
    case 'EUR': return '€';
    case 'BTC': return '₿';
    case 'ETH': return 'Ξ';
    case 'LTRY': return 'LTRY';
    default: return '$';
  }
};

export const formatLargeNumber = (amount: number, currency: Currency): string => {
  const convertedAmount = convertCurrency(amount, 'USD', currency);
  
  if (currency === 'BTC' || currency === 'ETH') {
    return formatCurrency(amount, currency);
  }
  
  if (convertedAmount >= 1000000) {
    return `${getCurrencySymbol(currency)}${(convertedAmount / 1000000).toFixed(1)}M`;
  } else if (convertedAmount >= 1000) {
    return `${getCurrencySymbol(currency)}${(convertedAmount / 1000).toFixed(1)}K`;
  }
  
  return formatCurrency(amount, currency);
};