import { Set } from "@/app/types/set";
import { loadSet } from "@/app/web";
import { JSX } from "react/jsx-runtime";

export default function LoadSetFromScryfall():JSX.Element {
    async function load(formData:FormData) {
        'use server'
        await loadSet(formData.get("code")?.toString() ?? "XXX");
    }

    return <div>
        Load set from Scryfall:
        <form action={load}>
            <input minLength={3} maxLength={5} type="text" name="code" />
            <button type="submit">Load</button>
        </form>
    </div>
}