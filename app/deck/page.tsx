import Image from "next/image";
import SetList from "../components/set/SetList";
import { loadSets } from "../web";
import { Set } from "../types/set";
import DeckList from "../components/deck/DeckList";


export default function Home() {
  return <div>
    <h1><a href="/">⬅️ Home</a></h1>
    {DeckList()}
  </div>;
}