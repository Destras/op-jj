import React, { useState, useEffect } from 'react'
import { useLocation, Redirect } from "react-router-dom"
import config, { URL } from '../../config'

import initialState from '../../initialState'
import levelWraper from '../assets/static/level.png'
import marcoGold from '../assets/static/ligas/goldM.png'
import favOn from '../assets/static/fav-on.png'
import favOff from '../assets/static/fav-off-2.png'
import Summoner__resumen from '../components/summoner__resumen'
import Summoner__partidas from '../components/summoner__partidas'

import '../assets/components/Summoner.scss'


const Summoner = () => {
    const buscar = useLocation().search.slice(6)
    const [state, setState] = useState()//initialState.data
    const [fav, setFav] = useState(favOff)
    useEffect(() => {
        fetch(`${URL}/api/lol/${buscar}`)
            .then(data => { return data.json() })
            .then(data => {
                if(!data.estatus2){
                    if(data.errorMessages === 404){
                        <Redirect to='/notfound' />
                    }
                }
                const historialStorage = JSON.parse(localStorage.getItem('historial'))
                if (historialStorage !== null) {
                    if (historialStorage.find((item) => { return item.name === data.data.cuenta.name }) !== undefined) {
                        // si lo tengo en fav le pongo este hermoso icono
                        setFav(favOn)
                    }
                }
                setState(data.data)
            })

        document.title = `${buscar} - Summoner stats- League of Legends`
    }, [])
    const handleFavoritos = () => {
        // se encarga de agregar o sacar de favoritos. si no ahi nada en el storage este esta en null
        const lista = (JSON.parse(localStorage.getItem('historial')))
        const lista2 = (JSON.parse(localStorage.getItem('recientes')))
        if (fav === favOn) {
            localStorage.setItem('historial', JSON.stringify(lista.filter((item) => { if (item.name !== state.cuenta.name) return item })))
            if (lista2 !== null) {
                localStorage.setItem('recientes', JSON.stringify(lista2.map((item) => { if (item.name !== state.cuenta.name) { return item } else { return { name: item.name, fav: false } } })))
            }
            setFav(favOff)
        } else {
            if (lista !== null) {
                localStorage.setItem('historial', JSON.stringify([...lista, { name: state.cuenta.name, fav: true }]))
            } else {
                localStorage.setItem('historial', JSON.stringify([{ name: state.cuenta.name, fav: true }]))
            }
            if(lista2 !== null){
                localStorage.setItem('recientes', JSON.stringify(lista2.map((item) => { if (item.name !== state.cuenta.name) { return item } else { return { name: item.name, fav: true } } })))
            }
            setFav(favOn)
        }
    }
    return (
        <div className='summoner__page'>
            {state ?
            <div className='noticaisHeader' >{state.estatus2 !== 200
                ? <div>
                    {state.errorMessages === 404 ? <Redirect to='/notfound' />
                    :<div className='noticaisHeader__txt'>Hubo un error de servidor ({state.errorMessages}), se mostrara una pagina de muestra estática </div>}
                </div>
                :null
            }</div>
            : null    
        }
            {state
                ? <div className='summoner__header'>
                    <div className='summoner__profile__wraper'>
                        <ul className='summoner__profile__wraper__ligas'>
                            <li>S6 Gold</li>
                            <li>S7 Gold</li>
                            <li>S8 Platinum</li>
                            <li>S9 Diamond</li>
                        </ul>
                        <img className='summoner__marco' src={marcoGold} alt="Marco" />
                        <img className='summoner__fotoPerfil' src={`http://ddragon.leagueoflegends.com/cdn/10.16.1/img/profileicon/${state.cuenta.profileIconId}.png`} alt="Icono" />
                        <img className='summoner__levelWraper' src={levelWraper} alt="level" />
                        <span className='summoner__levle__txt'>{state.cuenta.summonerLevel}</span>
                    </div>
                    <div className='summoner__info__wraper'>
                        <div className='summoner__txt__info'>
                            <span className='summoner__name'>
                                {state.cuenta.name}
                            </span>
                            <div className='summoner__fav__wraper' onClick={handleFavoritos}>
                                <img id='summoner__favIcon' className='summoner__fav__img' src={fav} alt="favorito" />
                                <span className='summoner__fav__txt'>Favoritos</span>
                            </div>
                        </div>
                    </div>
                </div>
                : <p>cargando va a tardar unos segundos :/</p>
            }
            <div className='separador'>
                <div>
                    <div className='separador__item izquierda derecha separador--active'>Resumen </div>
                    <div className='separador__item derecha'>Campeones</div>
                    <div className='separador__item derecha'>Ligas</div>
                </div>
            </div>
            <div className='summoner__info'>
                {state
                    ? <Summoner__resumen estado={state.liga} historialAcum={state.historialAcum} ></Summoner__resumen>
                    : <p>cargando</p>
                }
            </div>
            <div className='summoner__partidas'>
                {state
                    ? <Summoner__partidas partidas3={[state.historialAcum[0], state.historialAcum[1], state.historialAcum[2]]} {...state.summonerPartidasData}></Summoner__partidas>
                    : <p>cargando</p>
                }
            </div>
        </div>
    )
}

export default Summoner