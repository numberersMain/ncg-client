import { JSX } from "react/jsx-runtime";
import { CardIdentityWithAmount } from "@/app/types/card";
import { CardListElement } from "../card/CardListElement";
import { loadCard } from "@/app/web";
import { AmountCardListElement } from "./AmountCardListElement";
import { Deck } from "@/app/types/deck";

async function CardWithAmountDisplay(params: {cwa:CardIdentityWithAmount, deck:Deck, zone:string}):Promise<JSX.Element> {
    return <AmountCardListElement card={await loadCard(params.cwa.card.set, params.cwa.card.cardNumber)} amount={params.cwa.amount} deck={params.deck} zone={params.zone}/>
}

export default function Zone(params: {name:string, cwas:CardIdentityWithAmount[], deck:Deck, zone:string}):JSX.Element {
    const cardList:JSX.Element[] = params.cwas.map((value, index, array) => <CardWithAmountDisplay key={index} cwa={value} deck={params.deck} zone={params.zone}/>);

    return <div className="zone detail" id={params.name}>
        <h3>{params.name}</h3>
        {cardList}
    </div>
}