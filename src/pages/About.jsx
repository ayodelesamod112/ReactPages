import { useState } from "react";

export function About({Title ,Content, image}) {
     const [isVisible, setIsVisible] = useState(true);

    return (
        <>
        <h1>hello,{Title}</h1>
        <p>{Content}</p>
        <img src={image} alt="react image.svg" width="200px"/>
        
 
  
    <div>
      {isVisible && <p>Hello, I am visible!</p>}
      <button onClick={() => setIsVisible(!isVisible)}>
        Toggle
      </button>
    </div>


        </>
    )
 }
 