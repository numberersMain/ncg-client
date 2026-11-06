import { Card } from "@/app/types/card";
import { Set } from "@/app/types/set"
import { loadCardsFromSet, loadSet } from "@/app/web"
import { JSX } from "react/jsx-runtime";

export default async function Page({
  params,
}: {
  params: Promise<{ set: string }>
}) {
    const setObj:Set = await loadSet((await params).set);
    const cards:Card[] = await loadCardsFromSet((await params).set);
    const cardList:JSX.Element[] = [];
    for (const card of cards) {
        cardList.push(<li key={card.id}>{card.name}</li>)
    }
    return <div>
        <h1><a href="/set">⬅️</a> {setObj.name} ({setObj.code})</h1>
        <h2>Set:</h2>
        <table>
            <thead>
                <tr>
                    <th>Field</th>
                    <th>Value</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>id</td>
                    <td>{setObj.id}</td>
                </tr>
                <tr>
                    <td>name</td>
                    <td>{setObj.name}</td>
                </tr>
                <tr>
                    <td>code</td>
                    <td>{setObj.code}</td>
                </tr>
                <tr>
                    <td>icon.type</td>
                    <td>{setObj.icon.type}</td>
                </tr>
                <tr>
                    <td>author</td>
                    {setObj.author ? (
                        <td>{setObj.author}</td>
                    ) : <span>n/A</span>}
                </tr>
                <tr>
                    <td>copyright</td>
                    {setObj.copyright ? (
                        <td>{setObj.copyright}</td>
                    ) : <span>n/A</span>}
                </tr>
            </tbody>
        </table>
        <h2>Cards:</h2>
        <ul>
            {cardList}
        </ul>
    </div>
}