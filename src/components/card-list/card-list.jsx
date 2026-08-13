import Card from "../card/card";
import "./card-list.css";

const CardList = ({ monsters }) => {
    return (
        <div className="card-list-container">
            {monsters.map(({ id, name, email }, idx) => (
                <Card
                    key={`${name}-${idx}`}
                    id={id}
                    name={name}
                    email={email}
                />
            ))}
        </div>
    );
};

export default CardList;
