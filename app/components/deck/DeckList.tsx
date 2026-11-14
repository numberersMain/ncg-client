import { JSX } from "react/jsx-runtime";
import { loadDecks, loginState } from "@/app/web";
import { Deck } from "@/app/types/deck";
import DeckListElement from "./DeckListElement";

export default async function DeckList():Promise<JSX.Element> {
    if (!loginState.loggedIn) {
        return  <div className="list decks">
            <h1>Decks</h1>
            <span>Not logged in.</span>
        </div>
    }

    const deckList:JSX.Element[] = [];
    for (const deck of await loadDecks()) {
        deckList.push(DeckListElement(deck));
    }
    return <div className="list decks">
            <h1>Decks</h1>
            {deckList}
        </div>
}