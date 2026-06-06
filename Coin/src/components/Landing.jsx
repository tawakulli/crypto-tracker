import { useState, useEffect } from 'react';

// API
import { getCoin } from '../services/api';

// Components
import Loader from './Loader';
import Coin from './Coin';

const Landing = () => {
    const [coins, setCoins] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        const fetchAPI = async () => {
            const data = await getCoin();
            setCoins(data);
        };

        fetchAPI();
    }, []);

    const searchHandler = (event) => {
        setSearch(event.target.value);
    };

    const searchedCoins = coins.filter((coin) =>
        coin.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <main className="landing">
            <section className="landing__header">
                <div>
                    <p className="landing__eyebrow">Live market board</p>
                    <h1>Crypto Tracker</h1>
                </div>

                <label className="landing__search">
                    <span>Search</span>
                    <input
                        type="text"
                        placeholder="Search a coin..."
                        value={search}
                        onChange={searchHandler}
                    />
                </label>
            </section>

            {coins.length ? (
                searchedCoins.length ? (
                    <section className="coin-grid" aria-label="Cryptocurrency prices">
                        {searchedCoins.map((coin) => (
                            <Coin
                                key={coin.id}
                                name={coin.name}
                                image={coin.image}
                                symbol={coin.symbol}
                                price={coin.current_price}
                                marketCap={coin.market_cap}
                                priceChange={coin.price_change_percentage_24h}
                            />
                        ))}
                    </section>
                ) : (
                    <p className="landing__empty">No coin found for "{search}".</p>
                )
            ) : (
                <Loader />
            )}
        </main>
    );
};

export default Landing;
