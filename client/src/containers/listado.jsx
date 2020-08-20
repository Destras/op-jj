import React, { useState, useEffect } from 'react'
import { URL } from '../../config' // me tengo q traer la url q va cambiando dependiendo del entorno
import config from '../../config'
import { Link } from 'react-router-dom'
const Listado = () => {
    const [state, setState] = useState()
    useEffect(() => {
        fetch(`${URL}/api/lol/personicus`)
            .then(function (response) {
                return response.json()
            })
            .then(function (myJson) {
                console.log(myJson)
                setState(myJson)
            })
            .catch((err) => console.log("el error es", err))
    }, [])
    return (
        <div>
            Listado
            <button>
                <Link to='/'>
                    a home man
               </Link>
            </button>
            {state ? <div>
                data resived
            </div> : <p> no ahi nadie </p>}
        </div>
    )
}

export default Listado