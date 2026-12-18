import { Set } from "@/app/types/set";
import { convertHtmlToReact } from "@hedgedoc/html-to-react";
import { JSX } from "react/jsx-runtime";
import { login, loginState } from "../web";
import { refresh } from "next/cache";

async function submitLogin(formData:FormData) {
    'use server'
    const username = formData.get("username");
    const password = formData.get("password");
    if (username && password)
        await login(username.toString(), password.toString());
    refresh();
}

export default function MainBar():JSX.Element {
    return <div className="mainbar" id="mainbar">
        <a href="/">
            <h1>numby's Custom Gathering</h1>
        </a>
        <div className="login">
            <form action={submitLogin}>
                <div className="stack">
                    {loginState.loggedIn ? <span>{loginState.user?.username}</span> : <span>Login:</span>}
                    <input type="text" placeholder="username" name="username"/>
                    <input type="password" placeholder="password" name="password"/>
                </div>
                <button type="submit">login</button>
            </form>
        </div>
    </div>
}