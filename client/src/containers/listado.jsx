import React, { useState, useEffect } from 'react'
import { URL } from '../../config' // me tengo q traer la url q va cambiando dependiendo del entorno
import { Link } from 'react-router-dom'
const Listado = () => {
    console.log("la url es",URL)

    const [state, setState] = useState()
    useEffect(() => {
        fetch(`${URL}/api/getList`)
            .then(function (response) {
                return response.json()
            })
            .then(function (myJson) {
                setState(myJson)
            })
            .catch((err) => console.log("el error es", err))
    }, [])
    console.log(state)
    return (
        <div>
            Listado
            <button>
                <Link to='/'>
                    a home man
               </Link>
            </button>
            {state ? <div>
                {state.map((item) => { return <p key={item}>{item}</p> })}
            </div> : <p> no ahi nadie </p>}
        </div>
    )
}

export default Listado