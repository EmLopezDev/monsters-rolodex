import { type ChangeEvent } from "react";
import { useState, useEffect } from "react";
import { getData } from "./utils/data.js";
import CardList from "./components/card-list/card-list.js";
import SearchBox from "./components/search-box/search-box";
import "./App.css";

export type Monster = {
    id: string;
    name: string;
    email: string;
};

const App = () => {
    const [monsters, setMonsters] = useState<Monster[]>([]);
    const [filteredMonsters, setFilteredMonsters] = useState(monsters);

    const onSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
        const searchString = event.target.value.toLowerCase();
        const newFilteredMonsters = monsters.filter((monster) =>
            monster.name.toLowerCase().includes(searchString),
        );
        setFilteredMonsters(newFilteredMonsters);
    };

    useEffect(() => {
        const fetchMonsters = async () => {
            const monsters = await getData<Monster[]>("https://jsonplaceholder.typicode.com/users");
            setMonsters(monsters);
            setFilteredMonsters(monsters);
        };
        fetchMonsters();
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
