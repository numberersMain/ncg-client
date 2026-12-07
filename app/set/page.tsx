import Image from "next/image";
import SetList from "../components/set/SetList";
import { loadSets } from "../web";
import { Set } from "../types/set";
import MainBar from "../components/MainBar";


export default function Home() {
  return <div>
    <MainBar/>
    {SetList()}
  </div>;
}

export const instant = false