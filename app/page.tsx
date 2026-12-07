import { Set } from "./types/set";
import { loadSets } from "./web";
import SetList from "./components/set/SetList";
import DeckList from "./components/deck/DeckList";
import MainBar from "./components/MainBar";


export default function Home() {
  return <div>
    <MainBar/>
    <DeckList/>
    <SetList/>
  </div>
}

export const instant = false
