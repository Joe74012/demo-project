import { useEffect, useState } from "react";
import "../style/Coins.css";
import FavoriteIcon from '@mui/icons-material/Favorite';
import QueryStatsIcon from '@mui/icons-material/QueryStats';

function Coins({ zoekterm = "" }) {
    const [coindeskData, setCoindeskData] = useState([]);
    const [favorites, setFavorites] = useState([]);

    useEffect(() => {
        fetch("https://data-api.coindesk.com/asset/v1/top/list?page=1&page_size=100&sort_by=CIRCULATING_MKT_CAP_USD&sort_direction=DESC&groups=ID,BASIC,SUPPLY,PRICE,MKT_CAP,VOLUME,CHANGE,TOPLIST_RANK&toplist_quote_asset=USD")
            .then((r) => r.json())
            .then((data) => setCoindeskData(data.Data.LIST));
    }, []);

    function addFavorite(coin) {
        setFavorites((prev) => {
            const isAlreadyFavorite = prev.some((c) => c.SYMBOL === coin.SYMBOL);
            if (isAlreadyFavorite) {
                return prev.filter((c) => c.SYMBOL !== coin.SYMBOL);
            } else {
                return [...prev, coin];
            }
        });
    }

    return (
        <>
            <h1>Coins:</h1>
            <div className={"coin-grid"}>
                {coindeskData
                    .filter((coin) => coin.SYMBOL.includes(zoekterm.toUpperCase()))
                    .map((coin) => (
                        <Coin key={coin.SYMBOL} naam={coin.SYMBOL} waarde={coin.PRICE_USD} img={coin.LOGO_URL}
                              isFavorite={favorites.some((c) => c.SYMBOL === coin.SYMBOL)}
                              onAddFavorite={() => addFavorite(coin)} />
                    ))}
            </div>

            <h1>Favorieten:</h1>
            <div className={"coin-grid"}>
                {coindeskData
                    .filter((coin) => favorites.some((c) => c.SYMBOL === coin.SYMBOL))
                    .map((coin) => (
                        <Coin key={coin.SYMBOL} naam={coin.SYMBOL} waarde={coin.PRICE_USD} img={coin.LOGO_URL}
                              isFavorite={true}
                              onAddFavorite={() => addFavorite(coin)} />
                    ))}
            </div>
        </>
    );
}

function Coin({ naam, waarde, img, isFavorite, onAddFavorite }) {
    return (
        <div className={"box"}>
            <div className={"e"}>
                <div className={"b"}>
                    <img src={img} alt={naam} style={{ width: "50px", height: "50px" }} />
                    <h2>{naam}</h2>
                </div>
                <a href={"#"}>
                    <div className={"circle"}>
                        <QueryStatsIcon/>
                    </div>
                </a>
            </div>
            <div className={"e"}>
                <p>${waarde.toLocaleString("en-US", { minimumFractionDigits: 7, maximumFractionDigits: 7 })}</p>
                <a href={"#"} onClick={(e) => { e.preventDefault(); onAddFavorite(); }}>
                    <div className={`heart ${isFavorite ? "favorite-active" : ""}`}>
                        <FavoriteIcon/>
                    </div>
                </a>
            </div>
        </div>
    );
}

export default Coins;