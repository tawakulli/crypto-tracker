const Coin = ({ name, image, symbol, price, marketCap, priceChange }) => {
    const isPositive = priceChange >= 0;

    return (
        <article className="coin-card">
            <div className="coin-card__top">
                <img className="coin-card__image" src={image} alt={name} />

                <div className="coin-card__identity">
                    <h2>{name}</h2>
                    <span>{symbol.toUpperCase()}</span>
                </div>
            </div>

            <div className="coin-card__price">
                <span>Price</span>
                <strong>${price.toLocaleString()}</strong>
            </div>

            <div className="coin-card__meta">
                <div>
                    <span>24h</span>
                    <strong className={isPositive ? "coin-card__change--up" : "coin-card__change--down"}>
                        {isPositive ? "+" : "-"}
                        {Math.abs(priceChange).toFixed(2)}%
                    </strong>
                </div>

                <div>
                    <span>Market cap</span>
                    <strong>${marketCap.toLocaleString()}</strong>
                </div>
            </div>
        </article>
    );
};

export default Coin;
