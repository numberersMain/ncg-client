import Image from "next/image";
import SetList from "../components/set/SetList";
import { loadSets } from "../web";
import { Set } from "../types/set";
import DeckList from "../components/deck/DeckList";
import MainBar from "../components/MainBar";


export default function Home() {
  return <div>
    <MainBar/>
    {DeckList()}
  </div>;
}

export const instant = false;