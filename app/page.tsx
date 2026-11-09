import { Set } from "./types/set";
import { loadSets } from "./web";
import SetList from "./components/set/SetList";
import DeckList from "./components/deck/DeckList";


export default function Home() {
  return <div>
    <DeckList/>
    <SetList/>
  </div>
}
