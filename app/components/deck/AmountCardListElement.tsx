"use server"

import { CardSelection, setCardSelection } from "@/app/deck/[id]/page";
import { Card } from "@/app/types/card";
import { Deck } from "@/app/types/deck";
import { addCardToDeck, removeCardFromDeck } from "@/app/web";
import { refresh } from "next/cache";
import { JSX } from "react";

export async function AmountCardListElement(props: {card: Card, amount: number, deck: Deck, zone: string, cardSelection:CardSelection}): Promise<JSX.Element> {
    "use server";

    async function set4 () {
        "use server";
        if (props.deck.id)
            addCardToDeck(props.deck.id, props.card.set, props.card.cardNumber, 4 - props.amount, props.zone);
        refresh();
    }

    async function minus1 () {
        "use server";
        if (props.deck.id)
            removeCardFromDeck(props.deck.id, props.card.set, props.card.cardNumber, 1, props.zone);
        refresh();
    }

    async function plus1 () {
        "use server";
        if (props.deck.id)
            addCardToDeck(props.deck.id, props.card.set, props.card.cardNumber, 1, props.zone);
        refresh();
    }

    async function deleteAll () {
        "use server";
        if (props.deck.id)
            removeCardFromDeck(props.deck.id, props.card.set, props.card.cardNumber, props.amount, props.zone);
        refresh();
    }

    async function selectCard () {
        "use server";
        setCardSelection({
            zone: props.zone,
            set: props.card.set,
            card: props.card.cardNumber,
            amount: props.amount
        });
        refresh();
    }

    var cardClassName = "card item";
    if (props.cardSelection?.zone == props.zone && props.cardSelection.set == props.card.set && props.cardSelection.card == props.card.cardNumber) {
        cardClassName += " selected"
    }

    return <li key={props.card.id} className="cardListEntry">
        <div className="actionGrouper">
            <div className={cardClassName} onClick={selectCard}>
                <div className="left">
                    <button className="amtChip set4" onClick={set4}>4</button>
                    <button className="amtChip min1" onClick={minus1}>-1</button>
                    <span className="amtChip">{props.amount}x ({props.card.set}/{props.card.cardNumber})</span>
                    <button className="amtChip pls1" onClick={plus1}>+1</button>
                    <button className="amtChip delt" onClick={deleteAll}>x</button>
                    <br/><a href={"/card/" + props.card.set + "/" + props.card.cardNumber}>{props.card.name}</a>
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
