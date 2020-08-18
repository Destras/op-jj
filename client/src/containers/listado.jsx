import React, { useState, useEffect } from 'react'
import config from '../../config'
import { Link } from 'react-router-dom'

const Listado = () => {
    const URL = config.env === 'development' ? 'http://localhost:5000' : ''
    console.log("la url es",URL)

    const [state, setState] = useState()
    console.log("el proceso", config)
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