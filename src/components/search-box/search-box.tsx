import { type ChangeEventHandler } from "react";

import "./search-box.css";

type SearchBoxProps = {
    onChange: ChangeEventHandler<HTMLInputElement>;
};

const SearchBox = ({ onChange }: SearchBoxProps) => {
    return (
        <input
            id="search-box"
            className="search-box-container"
            placeholder="Search Monster"
            type="search"
            onChange={onChange}
        />
    );
};

export default SearchBox;
