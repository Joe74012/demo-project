import '../style/Detailpage.css';
import BarChartIcon from '@mui/icons-material/BarChart';
import { useParams } from "react-router";
import { useEffect, useState } from "react";

function Detailpage() {
    const { coinnaam } = useParams();
    const [coinData, setCoinData] = useState(null);

    useEffect(() => {
        fetch(`https://data-api.coindesk.com/asset/v2/metadata?assets=${coinnaam}&asset_lookup_priority=SYMBOL&quote_asset=USD&asset_language=en-US&groups=ID,BASIC,PRICE,CHANGE,DESCRIPTION_SUMMARY`)            .then((r) => r.json())
            .then((data) => setCoinData(data.Data[coinnaam]));
    }, []);

    if (!coinData) return <p>Laden..</p>;

    const percentage = coinData.SPOT_MOVING_24_HOUR_CHANGE_PERCENTAGE_USD;
    const isPositief = percentage >= 0;

    return (
        <div className="detail-page">
            <img src={coinData.LOGO_URL} alt={coinData.NAME} style={{ width: "100px" }} />
            <h1>{coinData.NAME} ({coinData.SYMBOL})</h1>
            <p>{coinData.ASSET_DESCRIPTION_SUMMARY}</p>
            <div className={`procentBox ${isPositief ? "green" : "red"}`}>
                <BarChartIcon/>
                {Math.abs(percentage).toFixed(2)}%
            </div>
        </div>
    );
}

export default Detailpage;