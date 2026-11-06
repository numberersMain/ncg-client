import { Card } from "@/app/types/card";
import { JSX } from "react";

export function CardListElement(card: Card): JSX.Element {
    return <li key={card.id}><a href={"/card/" + card.set + "/" + card.cardNumber}>{card.name}</a> ({card.cardNumber})</li>;
}
