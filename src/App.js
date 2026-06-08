import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import TicTacToe from './components/TicTacToe';


const getTTTResult = (moves=[],n) => {
  let xRows = Array.from({length:n}).fill(0);
  let xColumns = Array.from({length:n}).fill(0);
  let oRows = Array.from({length:n}).fill(0);
  let oColumns = Array.from({length:n}).fill(0);
  let xDig = 0;
  let xAdig = 0;
  let oDig = 0;
  let oAdig = 0;

  for(let i=0;i<moves.length;i++){
    let [r,c] = moves[i];
    if(i%2==0){
      xRows[r]++;
      xColumns[c]++;
      if(r==c) xDig++;
      if(r+c == n-1) xAdig++;
      if(xDig == n || xAdig == n || xRows[r] == n || xColumns[c] == n){
        return "X"
      }
    }else{
      oRows[r]++;
      oColumns[c]++;
      if(r==c) oDig++;
      if(r+c == n-1) oAdig++;
      if(oDig == n || oAdig == n || oRows[r] == n || oColumns[c] == n){
        return "O"
      }
    }
  }  

  if(n*n == moves.length) return "draw";
  return null;
}




function App() {
  

  return (
    <div>
      <TicTacToe boardSize={3}/>
    </div>
  );
}

export default App;
