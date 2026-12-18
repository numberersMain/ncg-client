import { createDeck } from "@/app/web";
import { refresh } from "next/cache";
import { JSX } from "react/jsx-runtime";

export default function CreateDeckWithName():JSX.Element {
    async function load(formData:FormData) {
        'use server'
        await createDeck(formData.get("name")?.toString() ?? "XXX");
        refresh();
    }

    return <div>
        Create deck with name:
        <form action={load}>
            <input minLength={1} maxLength={64} type="text" name="name" />
            <button type="submit">Create</button>
        </form>
    </div>
}