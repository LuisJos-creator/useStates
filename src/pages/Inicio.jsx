import React from 'react'
import Cards from '../components/Cards.jsx'
import Navbar from '../components/Navbar'
import { useState } from "react";

const Inicio = () => {
  const [cuenta, setCuenta] = useState(0)

  return (
    <>

      <Navbar
        cuenta={cuenta}
      />

      <div className="grid grid-cols-4 grid-rows-3 gap-4 px-10 m-10">

        <Cards
          cuenta={cuenta}
          setCuenta={setCuenta}
        />
        <Cards
          cuenta={cuenta}
          setCuenta={setCuenta}
        />
        <Cards
          cuenta={cuenta}
          setCuenta={setCuenta}
        />
        <Cards
          cuenta={cuenta}
          setCuenta={setCuenta}
        />

      </div>
    </>
  )
}

export default Inicio