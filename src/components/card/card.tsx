import { type Monster } from "../../App";
import "./card.css";

const Card = ({ id, name, email }: Monster) => {
    return (
        <div className="card-container">
            <img
                src={`https://robohash.org/${id}?set=set2`}
                alt={`monster ${id} image`}
            />
            <h3>{name}</h3>
            <p>{email}</p>
        </div>
    );
};

export default Card;
