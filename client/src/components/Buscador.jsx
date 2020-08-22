import React from 'react'
import '../assets/components/buscador.scss'

const Buscador = () => {
    return (
        <section className='buscador__container'>
            <input
                type="text" 
                id='input'
                className='input__basic input__home'
                placeholder='Nombre1, Nombre2, ...'
            />
        </section>
    )
}

export default Buscador