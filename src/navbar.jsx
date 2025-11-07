import ReactLogo from './assets/react.svg'
import './navbar.css'

function NavBar() {
      return (
            <nav className='navbar'>
                  <img src={ReactLogo} alt="React Logo" className='image' />
                  <p>ReactFacts</p>

            </nav>
      )
}

export default NavBar;