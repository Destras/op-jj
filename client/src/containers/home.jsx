import React from 'react'
import { Link } from 'react-router-dom';


const Home = () => {
    return(
        <div>
            home
            <button>
               <Link to='/listado'>
                    al listado bro
               </Link> 
            </button>
        </div>
    )
}

export default Home