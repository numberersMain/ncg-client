import { Set } from "@/app/types/set";
import { JSX } from "react/jsx-runtime";
import SetListElement from "./SetListElement";
import LoadSetFromScryfall from "./LoadSetFromScryfall";
import { loadSets, loginState } from "@/app/web";
import { connection } from "next/server";

export default async function SetList():Promise<JSX.Element> {
    await connection();
    if (!loginState.loggedIn) {
        return <div className="list sets">
            <h1>Sets</h1>
            <span>Not logged in.</span>
        </div>
    }

    const setList:JSX.Element[] = [];
    for (const set of await loadSets()) {
        setList.push(SetListElement(set));
    }
    return <div className="list sets">
            <h1>Sets</h1>
            <LoadSetFromScryfall/>
            {setList}
        </div>
}