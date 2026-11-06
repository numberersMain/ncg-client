import { Set } from "./types/set";
import { loadSets } from "./web";
import SetList from "./components/set/SetList";

const sets:Set[] = await loadSets();


export default function Home() {
  return SetList(sets);
}
