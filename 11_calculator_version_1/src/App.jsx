import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import styles from './App.module.css'
import Display from './component/display'
import ButtonContainer from './component/buttoncontainer'

function App() {

  return <div className={styles.calculator}>
      <Display></Display>
      <ButtonContainer></ButtonContainer>
  </div>
}

export default App
