import axios, { AxiosError, AxiosHeaders, AxiosResponse } from "axios";
import { Deck } from "../types/deck";
import { Set } from "../types/set";
import { Card } from "../types/card";

const serverUrl:string = "http://2.31.152.184:3000/";

export async function loadDecks():Promise<Deck[]> {
    const response:AxiosResponse = await axios.get(serverUrl + "deck/");
    return response.data;
}
export async function loadDeck(id:string):Promise<Deck> {
    const path = serverUrl + "deck/id/" + encodeURI(id) + "/";
    console.log(path);
    const response:AxiosResponse = await axios.get(path);
    return response.data;
}
export async function loadSets():Promise<Set[]> {
    const response:AxiosResponse = await axios.get(serverUrl + "set/");
    return response.data;
}
export async function loadSet(set:string):Promise<Set> {
    const response:AxiosResponse = await axios.get(serverUrl + "set/" + encodeURI(set) + "/");
    return response.data;
}
export async function loadCardsFromSet(set:string):Promise<Card[]> {
    const response:AxiosResponse = await axios.get(serverUrl + "card/set/" + encodeURI(set) + "/");
    return response.data;
}
export async function loadCard(set:string, card:string):Promise<Card> {
    const response:AxiosResponse = await axios.get(serverUrl + "card/set/" + encodeURI(set) + "/" + encodeURI(card) + "/");
    return response.data;
}
export async function uploadImage(set:string, card:string, image:ArrayBuffer):Promise<string> {
    const path = serverUrl + "card/set/" + encodeURI(set) + "/" + encodeURI(card) + "/image";
    console.log(path);
    const response:AxiosResponse = await axios.post(path, image, {headers: new AxiosHeaders("Content-Type: image/png")});
    return response.data;
}