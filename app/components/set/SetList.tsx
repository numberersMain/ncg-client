import { Set } from "@/app/types/set";
import { JSX } from "react/jsx-runtime";
import SetListElement from "./SetListElement";

export default function SetList(sets:Set[]):JSX.Element {
    const setList:JSX.Element[] = [];
    for (const set of sets) {
        setList.push(SetListElement(set));
    }
    return <div className="list sets">
            <h1>Sets</h1>
            {setList}
        </div>
}