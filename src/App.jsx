import { useState, useEffect } from "react";
import CardList from "./components/card-list/card-list";
import SearchBox from "./components/search-box/search-box";
import "./App.css";

const App = () => {
    const [monsters, setMonsters] = useState([]);
    const [filteredMonsters, setFilteredMonsters] = useState([]);

    const onSearchChange = (event) => {
        const searchString = event.target.value.toLowerCase();
        const newFilteredMonsters = monsters.filter((monster) =>
            monster.name.toLowerCase().includes(searchString),
        );
        setFilteredMonsters(newFilteredMonsters);
    };

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((response) => response.json())
            .then((data) => {
                setMonsters(data);
                setFilteredMonsters(data);
            });
    }, []);

    return (
        <div className="app-container">
            <h1 className="app-title">Monsters Rolodex</h1>
            <SearchBox onChange={onSearchChange} />
            <CardList monsters={filteredMonsters} />
        </div>
    );
};

export default App;
