
const API_URL = 'https://quotely.lol/api/v1/today';

const CACHE_KEY = 'taskflow_daily_quote';

export const getDailyQuote = async () => {
  const today = new Date().toISOString().slice(0, 10);

  // Check whether today's quote is already cached
  try {
    const cachedQuote = localStorage.getItem(CACHE_KEY);

    if (cachedQuote) {
      const parsed = JSON.parse(cachedQuote);

      if (parsed.date === today) {
        return parsed;
      }
    }
  } catch {
    localStorage.removeItem(CACHE_KEY);
  }

  // Fetch today's quote from the third-party API
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('Unable to fetch daily quote');
  }

  const result = await response.json();
  const quoteData = result.data;

  if (!quoteData?.quote || !quoteData?.author) {
    throw new Error('Invalid quote API response');
  }

  const quote = {
    quote: quoteData.quote,
    author: quoteData.author,
    category: quoteData.category || 'Inspiration',
    date: quoteData.date || today,
    url: quoteData.url || 'https://quotely.lol'
  };

  // Cache the quote for the current day
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(quote));
  } catch {
    // Continue even if browser storage is unavailable
  }

  return quote;
};
