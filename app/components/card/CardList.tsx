import { Card } from "@/app/types/card";
import { JSX } from "react";
import { CardListElement } from "./CardListElement";
import { Deck } from "@/app/types/deck";

export function CardList(cards: Card[], deck?: Deck): JSX.Element {
    const cardList: JSX.Element[] = [];
    for (const card of cards) {
        cardList.push(<CardListElement card={card} deck={deck} key={card.id}/>);
    }
    return <ul>
        {cardList}
    </ul>;
}

