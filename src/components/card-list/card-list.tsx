import { type Monster } from "../../App";
import Card from "../card/card.tsx";
import "./card-list.css";

type CardListProps = {
    monsters: Monster[];
};

const CardList = ({ monsters }: CardListProps) => {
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
