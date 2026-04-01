import '../style/App.css';
import { Routes, Route } from "react-router";
import { useState } from "react";
import Coins from './Coins.jsx';
import Detailpage from './Detailpage.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Searchbar from './Searchbar.jsx';

function App() {
    const [zoekterm, setZoekterm] = useState("");

    return (
        <>
            <header>
                <Sidebar />
                <Searchbar setZoekterm={setZoekterm} />
            </header>
            <main>
                <div>
                    <Routes>
                        <Route path="/" element={<Coins zoekterm={zoekterm} />} />
                        <Route path="/coin/:coinnaam" element={<Detailpage />} />
                    </Routes>
                </div>
            </main>
        </>
    );
}

export default App;