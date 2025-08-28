import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { UserCard } from './Components/UserCard.jsx'
import { QrCodeGenrater } from './Components/QrCodeGenrater.jsx'
import './index.css'
import './Qrcode.css'
import './Regfrom.css'
import App from './App.jsx'
import { Cart } from './Components/Cart.jsx'
import { UserDetails } from './Components/userDetails.jsx'
import { UserDetailsInputEvent } from './Components/UserDetailsInputEvent.jsx'
import { RegForm } from './Components/RegForm.jsx'
import { Advice } from './Components/Advice.jsx'
import { Weather } from './Components/Weather.jsx'
import { BmiCalclutor } from './Components/BmiCalclutor.jsx'
import { Currency } from './Components/Currency.jsx'
import { UEffect } from './Components/UEffect.jsx'
import { DigitalClock } from './Components/DigitalClock.jsx'
import { StrongPassword } from './Components/StrongPassword.jsx'
import { Accordion } from './Components/Accordion.jsx'
import { Calender } from './Components/Calender.jsx'
import { QuizApp } from './Components/QuizApp.jsx'
import { LearnUseReducer } from './Components/LearnUseReducer.jsx'
import { LearnUseReducerExample2 } from './Components/LearnUseReducerExample2.jsx'
import { AccordionP } from './Practice/AccordionP.jsx'
import { AccordionPratice } from './Practice/AccordionPratice.jsx'




createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <UserCard/> */}
    {/* <QrCodeGenrater /> */}
    {/* <Cart /> */}
    {/* <UserDetails /> */}
    {/* <UserDetailsInputEvent/> */}
    {/* <RegForm/> */}
    {/* <Advice/> */}
    {/* <Weather /> */}
    {/* <BmiCalclutor/> */}
    {/* <Currency/> */}
    {/* <UEffect/> */}
    {/* <DigitalClock /> */}
    {/* <StrongPassword/> */}
    {/* <Accordion /> */}
    {/* <Calender/> */}
    {/* <QuizApp /> */}
    {/* <LearnUseReducer/> */}
    {/* <LearnUseReducerExample2 /> */}



    {/* Practice Components */}
    {/* <AccordionP /> */}
    <AccordionPratice/>
  </StrictMode>,
)
