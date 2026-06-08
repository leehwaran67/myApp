import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
//라우팅 라이브러리 로드
import { Provider } from './components/context/Context.jsx'

import Home from './components/Home.jsx'
import Reservation from './components/Reservation.jsx'
import Waiting from './components/Waiting.jsx'
import Login from './components/Login.jsx'
import Member from './components/Member.jsx'
import Health from './components/Health.jsx'
import Road from './components/Road.jsx'
import Doctor from './components/Doctor.jsx'
import Patient from './components/Patient.tsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider>
      <BrowserRouter basename="/myApp">
        <Routes>
          <Route index element={<Home />} />
          <Route path="/Home" element={<Home />} />
          <Route path="/Reservation" element={<Reservation />} />
          <Route path="/Waiting" element={<Waiting />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/Member" element={<Member />} />
          <Route path="/Health" element={<Health />} />
          <Route path="/Road" element={<Road />} />
          <Route path="/Doctor" element={<Doctor />} />
          <Route path="/Patient" element={<Patient />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>
);
