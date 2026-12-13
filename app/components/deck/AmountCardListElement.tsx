"use server"

import { Card } from "@/app/types/card";
import { Deck } from "@/app/types/deck";
import { addCardToDeck } from "@/app/web";
import { JSX } from "react";

export async function AmountCardListElement(props: {card: Card, amount: number}): Promise<JSX.Element> {
    "use server";
    return <li key={props.card.id} className="cardListEntry">
        <div className="actionGrouper">
            <div className="card item">
                <div className="left">
                    {props.amount}x <a href={"/card/" + props.card.set + "/" + props.card.cardNumber}>{props.card.name}</a> ({props.card.set}/{props.card.cardNumber})
                    <hr/>
                    {props.card.oracleText}
                </div>
                <div className="right">
                    <img src={"http://2.31.152.184:3001/card/set/" + props.card.set + "/" + props.card.cardNumber + "/image"}/>
                </div>
            </div>
        </div>
    </li>;
}
