import React, {useState, useEffect} from 'react'
import config, { URL } from '../../config'
import { Link } from 'react-router-dom'

const Listado = () => {
    const [state, setState] = useState()
    // useEffect(()=>{
    //     fetch(`${URL}/api/lol/personicus`)
    //     .then(data =>{return data.json()})
    //     .then(data => setState(data))
    // },[])
    console.log(state)
    return (
        <div>
            Listado
            <button>
                <Link to='/'>
                    a home man
               </Link>
            </button>
        </div>
    )
}

export default Listado
