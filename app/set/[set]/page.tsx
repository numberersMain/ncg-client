import { Card } from "@/app/types/card";
import { Set } from "@/app/types/set"
import { loadCardsFromSet, loadDeck, loadDecks, loadSet, loginState } from "@/app/web"
import { JSX } from "react/jsx-runtime";
import { SetDataTable } from "../../components/set/SetDataTable";
import { CardList } from "../../components/card/CardList";
import { connection } from "next/server";
import MainBar from "@/app/components/MainBar";
import DeckSelector from "@/app/components/DeckSelector";
import { Deck } from "@/app/types/deck";
import { refresh } from "next/cache";
import LoadSetFromScryfall from "@/app/components/set/LoadSetFromScryfall";
import LoadCardFromScryfall from "@/app/components/card/LoadCardFromScryfall";

var deckName:string = "a";

async function setDeck(deck:string) {
  'use server'
  deckName = deck;
  console.log(deckName);
  refresh();
}

export default async function Page({
  params,
}: {
  params: Promise<{ set: string }>
}) {
  await connection();
    var h1content = <h1><a href="/set">⬅️</a> Not logged in.</h1>;
    var content = <span>Not logged in. </span>
    var decks:Deck[] = [];

    if (loginState.loggedIn) {
      const setObj:Set = await loadSet((await params).set);
      h1content = <h1><a href="/set">⬅️</a> {setObj.name} ({setObj.code})</h1>
      const cards:Card[] = await loadCardsFromSet((await params).set);
      var deck:Deck | undefined = undefined;
      try {
        deck = await loadDeck(deckName);
      } catch (error) {

      }
      const cardList: JSX.Element = CardList(cards, deck);
      const setDataTable = SetDataTable(setObj);
      decks = await loadDecks();
      content = <div>
        <h2>Set:</h2>
        {setDataTable}
        <h2>Cards:</h2>
        <LoadCardFromScryfall set={(await params).set}/>
        {cardList}
      </div>;
    }
    return <div>
      <MainBar/>
        {h1content}
        {content}
      <DeckSelector callback={setDeck} deck={deckName} decks={decks}/>
    </div>
}

export const instant = false;


