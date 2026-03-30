import '../style/App.css';
import Coins from './Coins.jsx';
function Favorites({ zoekterm }) {
    return (
        <>
            <Coins zoekterm={zoekterm} />
        </>
    );
}
export default Favorites;