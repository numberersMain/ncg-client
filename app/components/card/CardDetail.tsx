import { Card } from "@/app/types/card";
import { JSX } from "react";

function TableLine(key:string, value:string): JSX.Element {
    return <tr>
        <th>
            {key + ":"}
        </th>
        <td>
            {value}
        </td>
    </tr>
}

export function CardDetail(params: {card: Card}): JSX.Element {
    return <div className="card detail">
        <div className="left">
            <h2>{params.card.name} ({params.card.set}/{params.card.cardNumber})</h2>
            <hr/>
            {params.card.oracleText}
            <table>
                <tbody>
                    {params.card.artist ? TableLine("Artist", params.card.artist) : <tr/>}
                    {params.card.borderColor ? TableLine("Border Color", params.card.borderColor) : <tr/>}
                    {params.card.colorIdentity ? TableLine("Color Identity", params.card.colorIdentity) : <tr/>}
                    {params.card.colors ? TableLine("Colors", params.card.colors) : <tr/>}
                    {params.card.defense ? TableLine("Defense", params.card.defense.toString()) : <tr/>}
                    {params.card.flavorName ? TableLine("Flavor Name", params.card.flavorName) : <tr/>}
                    {params.card.flavorText ? TableLine("Flavor Text", params.card.flavorText) : <tr/>}
                    {params.card.manaCost ? TableLine("Mana Cost", params.card.manaCost) : <tr/>}
                    {params.card.manaValue ? TableLine("Mana Value", params.card.manaValue.toString()) : <tr/>}
                    {params.card.power ? TableLine("Power", params.card.power.toString()) : <tr/>}
                    {params.card.startingLoyalty ? TableLine("Starting Loyalty", params.card.startingLoyalty.toString()) : <tr/>}
                    {params.card.toughness ? TableLine("Toughness", params.card.toughness.toString()) : <tr/>}
                    {params.card.typeLine ? TableLine("Type", params.card.typeLine) : <tr/>}
                </tbody>
            </table>
        </div>
        <div className="right">
            <img src={"http://2.31.152.184:3001/card/set/" + params.card.set + "/" + params.card.cardNumber + "/image"}/>
        </div>
    </div>;
}
