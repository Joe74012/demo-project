// Sidebar.jsx
import "../style/Sidebar.css";
import SpaceDashboardIcon from '@mui/icons-material/SpaceDashboard';
import { Link } from "react-router";  // geen Routes/Route meer nodig

function Sidebar() {
    return (
        <div className="Sidebar">
            <Link to="/">
                <div className="div1">
                    <SpaceDashboardIcon />
                </div>
            </Link>
        </div>
    );
}
export default Sidebar;