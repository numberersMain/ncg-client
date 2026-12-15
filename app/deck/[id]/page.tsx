import { loadDeck, loginState } from "@/app/web"
import { Deck } from "@/app/types/deck";
import { connection } from "next/server";
import MainBar from "@/app/components/MainBar";
import Zone from "@/app/components/deck/Zone";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
    await connection();
    const deck:Deck = await loadDeck(decodeURI((await params).id));
    // const cards:Card[] = await loadCardsFromSet((await params).id);
    // const cardList: JSX.Element = CardList(cards);
    // const setDataTable = SetDataTable(deck);
    return <div>
      <MainBar/>
        {loginState.loggedIn ? 
        <div>
          <h1><a href="/deck">⬅️</a> {deck.name} ({deck.id})</h1>
          <h2>Deck:</h2>
          {/*setDataTable*/}
          <h2>Cards:</h2>
          <div className="zoneContainer">
            <Zone name="Mainboard" cwas={deck.mainboard} deck={deck} zone="main"/>
            <Zone name="Commanders" cwas={deck.commanders} deck={deck} zone="cmdr"/>
            <Zone name="Companions" cwas={deck.companions} deck={deck} zone="cmp"/>
            <Zone name="Sideboard" cwas={deck.sideboard} deck={deck} zone="side"/>
          </div>
        </div>
        : <span>Not logged in.</span>}
    </div>
}

export const instant = false;



