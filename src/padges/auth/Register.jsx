import React from 'react'
import RegisterForm from "../../componant/form/register/RegisterForm"
import ConstellationBackground from '../../componant/animation/ConstellationBackground'

function Register() {
  return (
    
       
        <ConstellationBackground
          count={135}
            connectionDistance={210}
            nodeColor="#00aaff"
            lineColor="rgba(102,204,255,0.25)"
            glow={false}
          >
            <div className="flex justify-center items-center min-h-screen p-2"> 
          <RegisterForm/>
        </div> 
        </ConstellationBackground>
       
   
        
   
  )
}

export default Register