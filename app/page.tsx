import { Set } from "./types/set";
import { loadSets } from "./web";
import SetList from "./components/set/SetList";


export default function Home() {
  return SetList();
}
