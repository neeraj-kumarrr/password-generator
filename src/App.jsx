import { useCallback, useEffect, useRef, useState } from 'react'
import "./styles/app.css"
// import { FlatESLint } from 'eslint/use-at-your-own-risk'

function App() {
  const [length , setLength] = useState(8)
  const [password , setPassword] = useState("")
  const [isNumber , setIsNumber] = useState(false)
  const [issymbol , setIssymbol] = useState(false)

  const passwordGenerator = useCallback(() => {

        let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
        
        let pass = ""

        if(isNumber) str += "0123456789"
        if(issymbol) str += "!@#$%%^&%^&**()_+{}[]"
        
        for(let i = 1 ; i <= length ; i++ ){
           let char = Math.floor(Math.random()*str.length +1)

           console.log("char" ,char);
           
          
           pass += str.charAt(char)

          console.log("pass" , pass);
          
        }

        setPassword(pass)

      }

   ,[length ,  isNumber , issymbol]) 

   let passRef = useRef(null)

   const copyToClip = useCallback(()=> {
    passRef.current.select()
    window.navigator.clipboard.writeText(password)
   } , [password])

   useEffect(() => {passwordGenerator()} , [length , isNumber ,issymbol , setPassword])

  return (
    <div className='main-div'>
      <h2 className='generator'>
        Password Generator</h2>
        
      
      <div className='password-generator'>    
          <input  
          value={password} 
          type='text'
          placeholder='password..'
          className='input-password'
          readOnly
          ref={passRef}
          // onChange={( ) => }
          />

          <button 
          onClick={copyToClip}
          className='copy-button'>Copy</button>
     </div>
    <div className=''>
      <div className='range-input'>

        <input 
        type="range"
        min={8}
        max={100}
        className='input-range'
        value={length}
        onChange={(e) => {setLength(e.target.value)}} />
        <label> length : {length}</label>

        <input
        type='checkbox'
        defaultChecked={isNumber}
        onChange={(e) =>{setIsNumber((prev) => !prev)}}
        id='number-checkbox'/>
        <label htmlFor='number-checkbox'>  Number</label>
                <input
        type='checkbox'
        defaultChecked={issymbol}
        onChange={(e) =>{setIssymbol((prev) => !prev)}}
        id='symbol-checkbox'/>
        <label htmlFor='symbol-checkbox' > symbol</label>


      </div>
      
      </div>    

      </div>

    
  )
 

  }

export default App
