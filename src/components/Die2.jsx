
export function Die2(props){ 
      return (
        
        <button
        style={{backgroundColor:props.die.isHeld?'lightgreen':'white'}}
         className="die"
         onClick={props.hold}
        > {props.die.value} </button>
      )
}