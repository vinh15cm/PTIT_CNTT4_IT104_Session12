import React from 'react'

export default function Calculator() {
    // ham cong
    const add = (a:number,b:number):number=>{
        return a+b;
    }
    // ham tru
    const subtract = (a:number,b:number):number=>{
        return a-b;
    }
    // ham nhan
    const multiply = (a:number,b:number):number=>{
        return a*b;
    }
    // ham chia
    const divide = (a:number,b:number):number=>{
        return b !==0  ? a/b :NaN;// tranh chia cho 0
    }
    const x=10;
    const y=5
  return (
    <div>
    <h2>Baitap2</h2>
    <ul>
              <li>{x} +{y} = {add(x, y)}</li>
              <li>{x} - {y} = {subtract(x, y)}</li>
              <li>{x} * {y} = {multiply(x, y)}</li>
              <li>{x} / {y} = {divide(x, y)}</li>
          </ul>

    </div>
  )
}
