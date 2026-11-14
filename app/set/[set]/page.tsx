import { Card } from "@/app/types/card";
import { Set } from "@/app/types/set"
import { loadCardsFromSet, loadSet, loginState } from "@/app/web"
import { JSX } from "react/jsx-runtime";
import { SetDataTable } from "../../components/set/SetDataTable";
import { CardList } from "../../components/card/CardList";
import { connection } from "next/server";
import MainBar from "@/app/components/MainBar";

export default async function Page({
  params,
}: {
  params: Promise<{ set: string }>
}) {
    await connection();
    var h1content = <h1><a href="/set">⬅️</a> Not logged in.</h1>;
    var content = <span>Not logged in. </span>
    if (loginState.loggedIn) {
      const setObj:Set = await loadSet((await params).set);
      h1content = <h1><a href="/set">⬅️</a> {setObj.name} ({setObj.code})</h1>
      const cards:Card[] = await loadCardsFromSet((await params).set);
      const cardList: JSX.Element = CardList(cards);
      const setDataTable = SetDataTable(setObj);
      content = <div>
        <h2>Set:</h2>
        {setDataTable}
        <h2>Cards:</h2>
        {cardList}
      </div>;
    }
    return <div>
      <MainBar/>
        {h1content}
        {content}
    </div>
}

export const instant = false



