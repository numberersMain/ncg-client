import { Deck } from "@/app/types/deck";
import { JSX } from "react/jsx-runtime";

export default function DeckListElement(deck:Deck):JSX.Element {
    return <div className="element deck" id={deck.id} key={deck.id}>
        <a href={"/deck/" + deck.id}>
            <h2>{deck.name} ({deck.id})</h2>
        </a>
        
    </div>
}