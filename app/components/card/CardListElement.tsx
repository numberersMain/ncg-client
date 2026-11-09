import { Card } from "@/app/types/card";
import { JSX } from "react";

export function CardListElement(card: Card): JSX.Element {
    return <li key={card.id} className="card item">
        <div>
            <div className="left">
                <a href={"/card/" + card.set + "/" + card.cardNumber}>{card.name}</a> ({card.set}/{card.cardNumber})
                <hr/>
                {card.oracleText}
            </div>
            <div className="right">
                <img src={"http://2.31.152.184:3000/card/set/" + card.set + "/" + card.cardNumber + "/image"}/>
            </div>
        </div>
    </li>;
}
