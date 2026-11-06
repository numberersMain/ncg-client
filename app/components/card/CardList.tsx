import { Card } from "@/app/types/card";
import { JSX } from "react";
import { CardListElement } from "./CardListElement";

export function CardList(cards: Card[]): JSX.Element {
    const cardList: JSX.Element[] = [];
    for (const card of cards) {
        cardList.push(CardListElement(card));
    }
    return <ul>
        {cardList}
    </ul>;
}

