import { JSX } from "react/jsx-runtime";
import { loadDecks } from "@/app/web";
import { Deck } from "@/app/types/deck";
import DeckListElement from "./DeckListElement";

const decks:Deck[] = await loadDecks();

export default function DeckList():JSX.Element {
    const deckList:JSX.Element[] = [];
    for (const deck of decks) {
        deckList.push(DeckListElement(deck));
    }
    return <div className="list decks">
            <h1>Decks</h1>
            {deckList}
        </div>
}