import React from 'react'
import Container from './Container'
import Logo from './Logo'
import HeaderMenu from './HeaderMenu'
import SearchBar from '../searchBar/SearchBar'
import { ShoppingCart } from 'lucide-react';
import FavoriteButton from './FavoriteButton'
import CartIcon from './CartIcon'
import SignIn from './SignIn'
import MobileMenu from './MobileMenu'
import { currentUser } from '@clerk/nextjs/server'
import { ClerkLoaded, SignedIn, UserButton, Show } from '@clerk/nextjs'

async function Header() {

  const user = await currentUser();

  return (
    <header className='bg-white/70 py-5 sticky top-0 z-50 backdrop-blur-md'>
      <Container className='flex items-center justify-between text-lightColor'>
        <div className='w-auto md:w-1/3 flex items-center gap-2.5 justify-start md:gap-0'> 
          <MobileMenu />
          <Logo />
        </div>
        <HeaderMenu/>
        <div className='w-auto md:w-1/3 flex items-center justify-end gap-5'>
            <SearchBar/>
            <CartIcon />
            <FavoriteButton />
            <ClerkLoaded> {/*ClerkLoaded kompnenta prikazuje child komponente kada god je clerk loaded child se pojavljuje*/}
              <Show when="signed-in">
                <UserButton/>
              </Show>
              {!user && <SignIn/>}
            </ClerkLoaded>
            
        </div>
      </Container>
    </header>
  )
}

export default Header
