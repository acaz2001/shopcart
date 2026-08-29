import { SignInButton } from '@clerk/nextjs'
import React from 'react'

//mode='modal' znaci da nas ne prebacuje na drugu stranicu 

function SignIn() {
  return (
    <SignInButton mode='modal'> 
      <button className='text-sm font-semibold hover:text-darkColor
      text-lightColor hover:cursor-pointer hoverEffect'>
        LogIn
      </button>
    </SignInButton>
  )
}

export default SignIn
