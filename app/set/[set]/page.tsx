import { Card } from "@/app/types/card";
import { Set } from "@/app/types/set"
import { loadCardsFromSet, loadSet } from "@/app/web"
import { JSX } from "react/jsx-runtime";
import { SetDataTable } from "../../components/set/SetDataTable";
import { CardList } from "../../components/card/CardList";
import { connection } from "next/server";

export default async function Page({
  params,
}: {
  params: Promise<{ set: string }>
}) {
    await connection();
    const setObj:Set = await loadSet((await params).set);
    const cards:Card[] = await loadCardsFromSet((await params).set);
    const cardList: JSX.Element = CardList(cards);
    const setDataTable = SetDataTable(setObj);
    return <div>
        <h1><a href="/set">⬅️</a> {setObj.name} ({setObj.code})</h1>
        <h2>Set:</h2>
        {setDataTable}
        <h2>Cards:</h2>
        {cardList}
    </div>
}

export const instant = false



