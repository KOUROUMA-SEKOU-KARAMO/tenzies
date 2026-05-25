import { useState,useRef, useEffect } from "react";
import Die from "./components/Die";
import { Die2 } from "./components/Die2";
import { nanoid } from "nanoid";
import ReactConfetti from "react-confetti";


export default  function App2(){
   
        const [dice,setDice]=useState(()=>generateAllNewDice())
        const buttonDice=useRef(null)

     function generateAllNewDice(){
         return new Array(10)
                    .fill(0)
                    .map(()=>({
                        value:Math.floor(Math.random()*7),
                        isHeld:false,
                        id:nanoid()
                    }))
     } 

      const gameWon=dice.every(die=>die.isHeld) && dice.every(die=>dice[0].value===die.value)
     
      useEffect(()=>{
            if(gameWon){
                buttonDice.current.focus() 
            }
      },[gameWon])

      function rollDice(){
          if(gameWon){
             setDice(generateAllNewDice())
          }else{ 
             setDice(prevDice=>prevDice.map(die=>die.isHeld?die:{...die,value:Math.floor(Math.random()*7)}))
          }
      }
       function hold(id){  
        setDice(objectDice=>objectDice.map(die=>die.id===id?{...die,isHeld:!die.isHeld}:die)) 
       }
        const listDiceEl=dice.map(die=><Die2 die={die} key={die.id} hold={()=>hold(die.id)} />)

     return <main>  
               {gameWon&&<ReactConfetti />}
           <div className="container-tenzies">
             <h1>Tenzies</h1>
             <p>Roll until all dice are the same. Click each die to freeze it at its currrent value between rools.</p>
              <ul className="tensies-items"> 
                  {listDiceEl}
              </ul>
                <button className="btn-roll" ref={buttonDice} onClick={rollDice}>{gameWon?'New Game':'Roll'}</button>
           </div>
     </main>
    }
