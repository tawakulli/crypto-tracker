// Gif
import spinner from "../gif/spinner.gif"

const Loader = () => {
    return (
        <div className="loader">
            <img src={spinner} alt="Loading" />
            <h1>Loading market data...</h1>
        </div>
    );
};

export default Loader;
