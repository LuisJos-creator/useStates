import React, { useState } from 'react'

const Cards = ({ cuenta, setCuenta }) => {
  const [comprado, setComprado] = useState(false)

    return (
      <>
        <div className="card bg-base-100 w-96 shadow-sm">
          <figure className="px-10 pt-10">
            <img
              src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
              alt="Shoes"
              className="rounded-xl" />
          </figure>
          <div className="card-body items-center text-center">
            <h2 className="card-title">Card Title</h2>
            <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
            <div className="card-actions">
              {!
                comprado ?

                  <button
                className="btn btn-primary"
                onClick={() => {
                  setComprado(true)
                  setCuenta(cuenta + 1)
                }}>
                Buy Now
              </button>

                :

                <button
                className="btn btn-color-neutral"
                onClick={() => {
                  setComprado(false)
                  setCuenta(cuenta - 1)
                }}>
                Remove
              </button>

              }

            </div>
          </div>
        </div>
      </>
    )
  }

  export default Cards