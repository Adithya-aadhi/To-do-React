export default function Input(props){
    return (
        <input 
              name="task" 
              onChange={props.handleChange} 
              value={props.list} 
              placeholder='add a task here ...'/>
    )
}