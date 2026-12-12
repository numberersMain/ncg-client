import { Set } from "@/app/types/set";
import { loadCard, loadSet } from "@/app/web";
import { refresh } from "next/cache";
import { JSX } from "react/jsx-runtime";

export default function LoadCardFromScryfall(props:{set:string}):JSX.Element {
    async function load(formData:FormData) {
        'use server'
        await loadCard(props.set, formData.get("card")?.toString() ?? "XXX");
        refresh();
    }

    return <div>
        Load card from Scryfall: ({props.set})
        <form action={load}>
            <input minLength={1} maxLength={5} type="text" name="card" />
            <button type="submit">Load</button>
        </form>
    </div>
}