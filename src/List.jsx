import Tasklist from "./Tasklist";

export default function List({char}){
    return (
        <ul>{char.map((data,index)=>
            <Tasklist key={index} data={data} />
            )}
        </ul>
    )
}


