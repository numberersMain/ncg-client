import { Set } from "@/app/types/set";

export function SetDataTable(setObj: Set) {
    return <table>
        <thead>
            <tr>
                <th>Field</th>
                <th>Value</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>id</td>
                <td>{setObj.id}</td>
            </tr>
            <tr>
                <td>name</td>
                <td>{setObj.name}</td>
            </tr>
            <tr>
                <td>code</td>
                <td>{setObj.code}</td>
            </tr>
            <tr>
                <td>icon.type</td>
                <td>{setObj.icon.type}</td>
            </tr>
            <tr>
                <td>author</td>
                {setObj.author ? (
                    <td>{setObj.author}</td>
                ) : <span>n/A</span>}
            </tr>
            <tr>
                <td>copyright</td>
                {setObj.copyright ? (
                    <td>{setObj.copyright}</td>
                ) : <span>n/A</span>}
            </tr>
        </tbody>
    </table>;
}
