import { Card } from "@/app/types/card";
import { loadSet, uploadImage } from "@/app/web";
import { ChangeEvent } from "react";
import { JSX } from "react/jsx-runtime";

export default function UploadImage(params:{card:Card}):JSX.Element {
    
    async function upload(formData:FormData) {
        'use server'
        const file:any = formData.get("file");
        await uploadImage(params.card.set, params.card.cardNumber, await file.arrayBuffer());
    }

    return <div>
        Upload different image:
        <form action={upload}>
            <input type="file" name="file" />
            <button type="submit">Load</button>
        </form>
    </div>
}