import { useState } from "react";
import Input from "./Input";
import Button from "./Button";
export default function Form({setChar}){
    const [list, setList] = useState("")
    
      function handleChange(event){
        const data=event.target.value
        setList(data);
      }
      function handleClick(e){
        e.preventDefault();
        if (!list.trim()) return;
        setChar(prev=>[...prev,list])
        setList("");
      }
    return (
        <form>
          <Input handleChange={handleChange} handleClick={handleClick} list={list}/>
          <Button handleClick={handleClick}/>
        </form>
    )
}
