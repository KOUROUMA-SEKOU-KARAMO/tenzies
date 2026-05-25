export default function  Die(props){ 
            const styleButton={backgroundColor:props.die.isHeld?'#08c148ff':'white'}
        return (
             <div className="item" onClick={props.hold} style={styleButton} >
                 
                {props.die.value}
             </div>
        )
}