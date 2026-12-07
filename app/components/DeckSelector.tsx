"use client"

import { Set } from "@/app/types/set";
import { convertHtmlToReact } from "@hedgedoc/html-to-react";
import { JSX } from "react/jsx-runtime";
import { loadDecks, login, loginState } from "../web";
import { refresh } from "next/cache";
import { Deck } from "../types/deck";

var callback: (deck:string) => void;

function DeckSelectOption(params: {deck:Deck}):JSX.Element {
    return <option value={params.deck.id} key={params.deck.id}>
        {params.deck.name}
    </option>
}

export default function DeckSelector(params: {callback: (deck:string) => void, deck: string, decks: Deck[]}):JSX.Element {
    callback = params.callback;

    const decks:Deck[] = params.decks;
    var deckSelectionOptions = decks.map((value, index, array) => <DeckSelectOption deck={value}/>);

    return <div className="selector widget" id="selector">
        <form>
            <label>Select a deck to add cards to:</label>
            <select name="deck" value={params.deck} onChange={(event) => {callback(event.target.value)}}>
                {deckSelectionOptions}
            </select>
        </form>
    </div>
}