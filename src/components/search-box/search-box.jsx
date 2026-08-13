import "./search-box.css";

const SearchBox = ({ onChange }) => {
    return (
        <input
            id="search-box"
            className="search-box-container"
            placeholder="Search monster"
            type="search"
            onChange={onChange}
        />
    );
};

export default SearchBox;
