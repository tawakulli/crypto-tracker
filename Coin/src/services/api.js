const BASE_URL = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=250&page=1&sparkline=false";

const getCoin = async () => {
    const response = await fetch(BASE_URL);

    if (!response.ok) {
        throw new Error(`CoinGecko request failed: ${response.status}`);
    }

    return response.json();
}

export { getCoin };
