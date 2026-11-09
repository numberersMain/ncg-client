import UploadImage from "@/app/components/card/UploadImage";
import { Card } from "@/app/types/card";
import { loadCard } from "@/app/web";
import { connection } from "next/server";

export default async function Page({
  params,
}: {
  params: Promise<{ set: string, card: string }>
}) {
  await connection();
    const card:Card = await loadCard((await params).set, (await params).card);
    return <div>
        <h1><a href={"/set/" + card.set}>⬅️</a> {card.name} ({card.id})</h1>
        <UploadImage card={card}/>
        <img src={"http://2.31.152.184:3000/card/set/" + card.set + "/" + card.cardNumber + "/image"}/>
    </div>
}

export const instant = false;