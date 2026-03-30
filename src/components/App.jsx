import '../style/App.css';
import { Routes, Route } from "react-router";
import { useState } from "react";
import Coins from './Coins.jsx';
import Favorites from './Favorites.jsx';
import "../style/Sidebar.css";
import "../style/Searchbar.css";
import Sidebar from '../components/Sidebar.jsx';
import Searchbar from './Searchbar.jsx';

function App() {
    const [zoekterm, setZoekterm] = useState("");

    return (
        <>
            <header className="header">
                <Sidebar />
                <Searchbar setZoekterm={setZoekterm} />
            </header>
            <main>
                <div className={"w"}>
                    <Routes>
                        <Route path="/" element={<Coins zoekterm={zoekterm} />} />
                        <Route path="/Favorites" element={<Favorites zoekterm={zoekterm} />} />
                    </Routes>
                </div>
            </main>
        </>
    );
}

export default App;