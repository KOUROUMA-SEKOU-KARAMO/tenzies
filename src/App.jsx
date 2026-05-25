import { useEffect, useRef, useState } from 'react';
import Confetti from  'react-confetti'
import './app.scss';
import ListTenzies from './components/Die';

import Die from './components/Die';
import {nanoid} from 'nanoid'
  function App(){

        const [dice,setDice] = useState(()=>generateAllNewDice()) 
        const buttonRef=useRef(null)

         function generateAllNewDice(){  
            const newDices=new Array(10).fill(0)
            const newDice=newDices.map(()=>({

                     value:Math.ceil(Math.random()*6),
                     isHeld:false,
                     id:nanoid()

                 }))
            //   return new Array(10).fill(0).map(()=>({
            //        value:Math.ceil(Math.random()*6) 
            //   }))

            return newDice
         }
  
        const gameWon= dice.every(die=>die.isHeld) && dice.every(die=>die.value===dice[0].value)
          
        
            useEffect(()=>{
                if(gameWon){ 
                    buttonRef.current.focus()
                }
            },[gameWon])
            
           function rollDice(){
                   if(!gameWon){
                     
                       setDice(prevDice=> prevDice.map(die=>die.isHeld?die:{...die,value:Math.floor(Math.random()*6)}) )
                   }else{
                     setDice(generateAllNewDice())
                   }
           }

           function hold(id){   
                  setDice(objectDice=>objectDice.map(die=>die.id===id?{...die,isHeld:!die.isHeld}:die))
           }
 
               
        const ListTenziesEl=dice.map(die =>  <Die hold={()=>hold(die.id)} key={die.id} die={die} />)
 
     return(
         <main>
                {gameWon&& <Confetti/>}
           <div className="container-tenzies">
             <h1>Tenzies</h1>
             <p>Roll until all dice are the same. Click each die to freeze it at its currrent value between rools.</p>
              <ul className="tensies-items">
               {ListTenziesEl}
              </ul>
                <button className="btn-roll" ref={buttonRef} onClick={rollDice}>{gameWon?'New Game ':'Roll' }</button>
           </div>
         </main>
     )
}

  export default App;
