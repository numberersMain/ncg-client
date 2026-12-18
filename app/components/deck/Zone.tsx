"use server";
import { JSX } from "react/jsx-runtime";
import { CardIdentityWithAmount } from "@/app/types/card";
import { CardListElement } from "../card/CardListElement";
import { addCardToDeck, loadCard, removeCardFromDeck } from "@/app/web";
import { AmountCardListElement } from "./AmountCardListElement";
import { Deck } from "@/app/types/deck";
import { CardSelection, setCardSelection } from "@/app/deck/[id]/page";
import { refresh } from "next/cache";

async function CardWithAmountDisplay(params: {cwa:CardIdentityWithAmount, deck:Deck, zone:string, cardSelection:CardSelection}):Promise<JSX.Element> {
    return <AmountCardListElement card={await loadCard(params.cwa.card.set, params.cwa.card.cardNumber)} amount={params.cwa.amount} deck={params.deck} zone={params.zone} cardSelection={params.cardSelection}/>
}


export default async function Zone(params: {name:string, cwas:CardIdentityWithAmount[], deck:Deck, zone:string, cardSelection:CardSelection}):Promise<JSX.Element> {
    "use server";

    async function move1() {
        "use server";
        if (params.deck.id && params.cardSelection) {
            removeCardFromDeck(params.deck.id, params.cardSelection.set, params.cardSelection.card, 1, params.cardSelection?.zone);
            addCardToDeck(params.deck.id, params.cardSelection.set, params.cardSelection.card, 1, params.zone);
            setCardSelection(undefined);
        }
        refresh();
    }

    const cardList:JSX.Element[] = params.cwas.map((value, index, array) => <CardWithAmountDisplay key={index} cwa={value} deck={params.deck} zone={params.zone} cardSelection={params.cardSelection}/>);

    return <div className="zone detail" id={params.name}>
        <h3>{params.name} <button className="moveHere" onClick={move1}>move 1</button><button className="moveHere">move all</button></h3>
        {cardList}
    </div>
}