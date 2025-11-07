import { useState } from 'react'
import './app.css'
// import { ReactBackground } from './assets/react-logo-half.png'
import NavBar from './navbar.jsx'

function App() {

      return (
            <div className="app-content-box">
                  <div className="app-content">
                        <NavBar />

                        <main>
                              <h1>Fun Facts About React</h1>
                              <ul>
                                    <li><span>Was first released in 2013 </span></li>
                                    <li><span>was originally created by Jordan Walke</span></li>
                                    <li> <span>Powers thousands of enterprise apps, including mobile apps</span></li>
                              </ul>
                        </main>
                        <footer>&copy; 2025 Luwadev Development. All Rights Reserved.</footer>
                  </div>
            </div>

      )
}

export default App
