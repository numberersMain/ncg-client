import { Set } from "@/app/types/set";
import { JSX } from "react/jsx-runtime";
import SetListElement from "./SetListElement";
import LoadSetFromScryfall from "./LoadSetFromScryfall";
import { loadSets } from "@/app/web";

const sets:Set[] = await loadSets();

export default function SetList():JSX.Element {
    const setList:JSX.Element[] = [];
    for (const set of sets) {
        setList.push(SetListElement(set));
    }
    return <div className="list sets">
            <h1>Sets</h1>
            <LoadSetFromScryfall/>
            {setList}
        </div>
}