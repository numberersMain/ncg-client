import Image from "next/image";
import SetList from "../components/set/SetList";
import { loadSets } from "../web";
import { Set } from "../types/set";

const sets:Set[] = await loadSets();


export default function Home() {
  return <div>
    <h1><a href="/">⬅️ Home</a></h1>{SetList(sets)}
  </div>;
}