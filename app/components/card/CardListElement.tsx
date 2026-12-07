import { Card } from "@/app/types/card";
import { Deck } from "@/app/types/deck";
import { JSX } from "react";

var _deck:Deck | undefined;

export function CardListElement(card: Card, deck?:Deck): JSX.Element {
    _deck = deck;
    return <li key={card.id} className="cardListEntry">
        <div className="actionGrouper">
            <div className="card item">
                <div className="left">
                    <a href={"/card/" + card.set + "/" + card.cardNumber}>{card.name}</a> ({card.set}/{card.cardNumber})
                    <hr/>
                    {card.oracleText}
                </div>
                <div className="right">
                    <img src={"http://2.31.152.184:3001/card/set/" + card.set + "/" + card.cardNumber + "/image"}/>
                </div>
            </div>
            <div className="actionsContent">
                <ul>
                    <li className="actionContainer">
                        <a className="action">📥</a>
                    </li>
                </ul>
            </div>
        </div>
    </li>;
}
