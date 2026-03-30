// Sidebar.jsx
import "../style/Sidebar.css";
import SpaceDashboardIcon from '@mui/icons-material/SpaceDashboard';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { Link } from "react-router";  // geen Routes/Route meer nodig

function Sidebar() {
    return (
        <div className="Sidebar">
            <Link to="/">
                <div className="div1">
                    <SpaceDashboardIcon />
                </div>
            </Link>
            <Link to="/Favorites">
                <div className="div2">
                    <FavoriteIcon />
                </div>
            </Link>
        </div>
    );
}
export default Sidebar;