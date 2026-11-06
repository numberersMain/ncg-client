import { Set } from "@/app/types/set";
import { convertHtmlToReact } from "@hedgedoc/html-to-react";
import { JSX } from "react/jsx-runtime";

export default function SetListElement(set:Set):JSX.Element {
    return <div className="element set" id={set.id} key={set.id}>
        <a href={"/set/" + set.code}>
            <h2>{set.icon.type == "svg" ? convertHtmlToReact(set.icon.data) : <span/>}{set.name}</h2>
        </a>
        <hr/>
        {set.code}
        
    </div>
}