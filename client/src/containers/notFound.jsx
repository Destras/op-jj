import React from 'react'

import '../assets/components/notFound.scss'
const NotFound = () => {
    // 209 el alto total del header con el footer
    console.log(window.innerHeight)
    return (
        <div className='notFound__container' style={{ minHeight: `${window.innerHeight - 309}px` }}>
            <div className='notFound__container__info'>
                <h1 className='notFound__container__h1'>
                    Este invocador no está registrado en OP.JJ, por favor, revise que lo haya escrito correctamente.
                </h1>
            </div>
        </div>
    )
}

export default NotFound