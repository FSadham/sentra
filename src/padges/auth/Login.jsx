import React from 'react'
import LoginForm from "../../componant/form/login/LoginForm"
import ConstellationBackground from '../../componant/animation/ConstellationBackground'
function Login() {
  return (
    <ConstellationBackground
              count={135}
                connectionDistance={210}
                nodeColor="#00aaff"
                lineColor="rgba(102,204,255,0.25)"
                glow={false}
              >
    <div className=' w-full h-[100vh] flex justify-center items-center  px-3'>
        <LoginForm/>
    </div>
    </ConstellationBackground>
  )
}

export default Login