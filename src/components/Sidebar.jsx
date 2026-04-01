import "../style/Sidebar.css";
import HomeFilledIcon from '@mui/icons-material/HomeFilled';
import { Link } from "react-router";

function Sidebar() {
    return (
        <div className="Sidebar">
            <Link to="/">
                <div className="Home">
                    <HomeFilledIcon />
                </div>
            </Link>
        </div>
    );
}
export default Sidebar;