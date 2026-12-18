"use server"

import { Card } from "@/app/types/card";
import { Deck } from "@/app/types/deck";
import { addCardToDeck } from "@/app/web";
import { JSX } from "react";

var _deck:Deck | undefined;

export async function CardListElement(props: {card: Card, deck?:Deck}): Promise<JSX.Element> {
    "use server";

    const addToDeck = async (event:any):Promise<void> => {
        "use server";
        console.log(props.card.name);
        const deck = props.deck;
        if (deck && deck.id)
            addCardToDeck(deck.id, props.card.set, props.card.cardNumber, 1, "main");
    };
    _deck = props.deck;
    return <li key={props.card.id} className="cardListEntry">
        <div className="actionGrouper">
            <div className="card item">
                <div className="left">
                    <a href={"/card/" + props.card.set + "/" + props.card.cardNumber}>{props.card.name}</a> ({props.card.set}/{props.card.cardNumber})
                    <hr/>
                    {props.card.oracleText}
                </div>
                <div className="right">
                    <img src={"http://2.31.152.184:3001/card/set/" + props.card.set + "/" + props.card.cardNumber + "/image"}/>
                </div>
            </div>
            <div className="actionsContent">
                <ul>
                    <li className="actionContainer">
                        <button className="action" onClick={addToDeck}>📥</button>
                    </li>
                </ul>
            </div>
        </div>
    </li>;
}
