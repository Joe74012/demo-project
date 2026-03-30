import "../style/Searchbar.css";
import SearchIcon from "@mui/icons-material/Search";

function Searchbar({ setZoekterm }) {
    return (
        <div className="zoekbalk">
            <SearchIcon />
            <input
                type="text"
                placeholder="Zoek...wwwww"
                onChange={(e) => setZoekterm(e.target.value)}
            />
        </div>
    );
}

export default Searchbar;