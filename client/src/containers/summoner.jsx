import React, { useState, useEffect } from 'react'
import { useLocation } from "react-router-dom"
import '../assets/components/Summoner.scss'
import initialState from '../../initialState'
import levelWraper from '../assets/static/level.png'
import marcoGold from '../assets/static/ligas/goldM.png'
import favOn from '../assets/static/fav-on.png'
import favOff from '../assets/static/fav-off-2.png'
import Summoner__resumen from '../components/summoner__resumen'
import Summoner__partidas from '../components/summoner__partidas'


const Summoner = () => {
    const buscar = useLocation().search.slice(6)
    const [state, setState] = useState(initialState)
    const [fav, setFav] = useState(favOff)
    useEffect(()=>{
        const historialStorage = JSON.parse(localStorage.getItem('historial'))
        if(historialStorage !== null && recientesStorage !== undefined){
            if (favList.find((item)=> {return item.name === state.cuenta.name }) !== undefined){
                // si lo tengo en fav le pongo este hermoso icono
                setFav(favOn)
            }
        }
        document.title = `${buscar} - Summoner stats- League of Legends`
    },[])
    const handleFavoritos = () => {
        const lista = (JSON.parse(localStorage.getItem('historial')))
        const lista2 = (JSON.parse(localStorage.getItem('recientes')))

        console.log(lista)
       if(fav === favOn){   
            localStorage.setItem('historial', JSON.stringify(lista.filter((item) => {if (item.name !== state.cuenta.name ) return item})))
            localStorage.setItem('recientes', JSON.stringify(lista2.map((item) => {if (item.name !== state.cuenta.name ) {return item} else {return {...item, fav: false}}})))
            setFav(favOff)
        }else{
            localStorage.setItem('historial', JSON.stringify([...lista, {name:state.cuenta.name, fav:true }]))
            localStorage.setItem('recientes', JSON.stringify(lista2.map((item) => {if (item.name !== state.cuenta.name ) {return item} else {return {...item, fav: true}}})))

            setFav(favOn)
        }
    }
    return (
        <div className='summoner__page'>
            <div className='summoner__header'>
                <div className='summoner__profile__wraper'>
                    <ul className='summoner__profile__wraper__ligas'>
                        <li>S6 Gold</li>
                        <li>S7 Gold</li>
                        <li>S8 Platinum</li>
                        <li>S9 Diamond</li>
                    </ul>
                    <img className='summoner__marco' src={marcoGold} alt="Marco" />
                    <img className='summoner__fotoPerfil' src={`http://ddragon.leagueoflegends.com/cdn/10.16.1/img/profileicon/${state.cuenta.profileIconId}.png`} alt="Icono" />
                    <img className='summoner__levelWraper' src={levelWraper} alt="level"/>
                    <span className='summoner__levle__txt'>{state.cuenta.summonerLevel}</span>
                </div>
                <div className='summoner__info__wraper'>
                    <div className='summoner__txt__info'>
                        <span className='summoner__name'>
                            {state.cuenta.name} 
                        </span>
                        <div className='summoner__fav__wraper' onClick={handleFavoritos}>
                            <img id='summoner__favIcon' className='summoner__fav__img' src={fav} alt="favorito"/>
                            <span  className='summoner__fav__txt'>Favoritos</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className='separador'>
                <div>
                    <div className='separador__item izquierda derecha separador--active'>Resumen </div>
                    <div className='separador__item derecha'>Campeones</div>
                    <div className='separador__item derecha'>Ligas</div>
                </div>
            </div>
            <div className='summoner__info'>
                <Summoner__resumen estado={state.liga}></Summoner__resumen>
            </div>
            <div className='summoner__partidas'>
                <Summoner__partidas></Summoner__partidas>
            </div>
        </div>
    )
}

export default Summoner