import { CardDetail } from "@/app/components/card/CardDetail";
import UploadImage from "@/app/components/card/UploadImage";
import MainBar from "@/app/components/MainBar";
import { Card } from "@/app/types/card";
import { loadCard, loginState, NotLoggedInError } from "@/app/web";
import { connection } from "next/server";

export default async function Page({
  params,
}: {
  params: Promise<{ set: string, card: string }>
}) {
  await connection();
    var card:Card = new Card("Not logged in", "Not logged in", "Not logged in");
    try {
      card = await loadCard((await params).set, (await params).card);
    } catch (error) {
      if (error instanceof NotLoggedInError) {
        card = new Card(error.message, error.message, error.message);
      }
    }
    return <div>
      <MainBar/>
      <h1><a href={"/set/" + card.set}>⬅️</a> {card.name} ({card.id})</h1>
      {loginState.loggedIn ? 
      <div>
        <CardDetail card={card}/>
        <UploadImage card={card}/>
        <img src={"http://2.31.152.184:3000/card/set/" + card.set + "/" + card.cardNumber + "/image"}/>
      </div>
        : <span>Not logged in yet.</span>}
    </div>
}

export const instant = false;