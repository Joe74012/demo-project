import { useEffect, useState } from "react";
import "../style/Coins.css";
import FavoriteIcon from '@mui/icons-material/Favorite';
import QueryStatsIcon from '@mui/icons-material/QueryStats';
import { Link } from "react-router";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ["#0088FE","#00C49F","#FFBB28","#FF8042","#A28CF5",
    "#FF6699","#00D4AA","#FF4444","#44BBFF","#FFD700"];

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

    const top10 = coindeskData.slice(0, 10).map((coin) => ({
        name: coin.SYMBOL,
        value: coin.CIRCULATING_MKT_CAP_USD,
    }));

    return (
        <>
            <h1>Marktaandeel Top 10:</h1>
            <PieChart width={500} height={400}>
                <Pie
                    data={top10}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={150}
                    label={({ name }) => name}
                >
                    {top10.map((_, index) => (
                        <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                <Legend />
            </PieChart>

            <h1>Favorieten:</h1>
            <div className={"coinGrid"}>
                {coindeskData
                    .filter((coin) => favorites.some((c) => c.SYMBOL === coin.SYMBOL))
                    .map((coin) => (
                        <Coin key={coin.SYMBOL} naam={coin.SYMBOL} waarde={coin.PRICE_USD} img={coin.LOGO_URL}
                              isFavorite={true}
                              onAddFavorite={() => addFavorite(coin)} />
                    ))}
            </div>
            <h1>Coins:</h1>
            <div className={"coinGrid"}>
                {coindeskData
                    .filter((coin) => coin.SYMBOL.includes(zoekterm.toUpperCase()))
                    .map((coin) => (
                        <Coin key={coin.SYMBOL} naam={coin.SYMBOL} waarde={coin.PRICE_USD} img={coin.LOGO_URL}
                              isFavorite={favorites.some((c) => c.SYMBOL === coin.SYMBOL)}
                              onAddFavorite={() => addFavorite(coin)} />
                    ))}
            </div>
        </>
    );
}

function Coin({ naam, waarde, img, isFavorite, onAddFavorite }) {
    return (
        <div className={"coinBox"}>
            <div className={"spacingCenter"}>
                <div className={"spacingBetween"}>
                    <img src={img} alt={naam} style={{ width: "50px", height: "50px" }} />
                    <h2>{naam}</h2>
                </div>
                <Link to={`/coin/${naam}`}>
                    <div className={"stats"}>
                        <QueryStatsIcon/>
                    </div>
                </Link>
            </div>
            <div className={"spacingCenter"}>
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