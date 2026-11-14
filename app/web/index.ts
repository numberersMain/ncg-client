import axios, { AxiosError, AxiosHeaders, AxiosRequestConfig, AxiosResponse } from "axios";
import { Deck } from "../types/deck";
import { Set } from "../types/set";
import { Card } from "../types/card";
import User from "../types/user";

// const serverUrl:string = "http://2.31.152.184:3000/";
const serverUrl:string = "http://localhost:3001/";
export class NotLoggedInError extends Error {

}
export type LoginState = {
    token: string,
    loggedIn: boolean,
    user: User | undefined
}
const notLoggedIn:NotLoggedInError = new NotLoggedInError("Not logged in.");

export var loginState:LoginState = {
    token: "NOT SET",
    loggedIn: false,
    user: undefined
}

function getToken(): AxiosRequestConfig<any, any> | undefined {
    return { headers: new AxiosHeaders("Authorization: Bearer " + loginState.token) };
}
export async function login(username:string, password:string):Promise<User> {
    const response:AxiosResponse = await axios.post(serverUrl + "login/", {
        "username": username,
        "password": password
    });
    loginState.loggedIn = true;
    loginState.token = response.data.token;
    loginState.user = response.data.user;
    return response.data.user;
}

export async function loadDecks():Promise<Deck[]> {
    console.log(loginState);
    if (loginState.loggedIn) {
        const response:AxiosResponse = await axios.get(serverUrl + "deck/", getToken());
        return response.data;
    } else {
        throw notLoggedIn;
    }
}

export async function loadDeck(id:string):Promise<Deck> {
    if (loginState.loggedIn) {
        const path = serverUrl + "deck/id/" + encodeURI(id) + "/";
        console.log(path);
        const response:AxiosResponse = await axios.get(path, getToken());
        return response.data;
    } else {
        throw notLoggedIn;
    }
}
export async function loadSets():Promise<Set[]> {
    if (loginState.loggedIn) {
        const response:AxiosResponse = await axios.get(serverUrl + "set/", getToken());
        return response.data;
    } else {
        throw notLoggedIn;
    }
}
export async function loadSet(set:string):Promise<Set> {
    if (loginState.loggedIn) {
        const response:AxiosResponse = await axios.get(serverUrl + "set/" + encodeURI(set) + "/", getToken());
        return response.data;
    } else {
        throw notLoggedIn;
    }
}
export async function loadCardsFromSet(set:string):Promise<Card[]> {
    if (loginState.loggedIn) {
        const response:AxiosResponse = await axios.get(serverUrl + "card/set/" + encodeURI(set) + "/", getToken());
        return response.data;
    } else {
        throw notLoggedIn;
    }
}
export async function loadCard(set:string, card:string):Promise<Card> {
    if (loginState.loggedIn) {
        const response:AxiosResponse = await axios.get(serverUrl + "card/set/" + encodeURI(set) + "/" + encodeURI(card) + "/", getToken());
        return response.data;
    } else {
        throw notLoggedIn;
    }
}
export async function uploadImage(set:string, card:string, image:ArrayBuffer):Promise<string> {
    if (loginState.loggedIn) {
        const path = serverUrl + "card/set/" + encodeURI(set) + "/" + encodeURI(card) + "/image";
        console.log(path);
        const response:AxiosResponse = await axios.post(path, image, {headers: new AxiosHeaders("Content-Type: image/png; Authorization: Bearer " + loginState.token)});
        return response.data;
    } else {
        throw notLoggedIn;
    }
}