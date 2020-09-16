import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

import Domination from '../assets/static/runas/domination.png'
import Inspiration from '../assets/static/runas/Whimsy.png'
import Precision from '../assets/static/runas/precision.png'
import Resolve from '../assets/static/runas/resolve.png'
import Sorcery from '../assets/static/runas/sorcery.png'

import flecha from '../assets/static/flecha.png'

import opacity from '../assets/static/opacity.png'

import tienda from '../assets/static/tienda.png'
import ward from '../assets/static/ward.png'
import wardRed from '../assets/static/ward-red.png'

const UnaPartida = (props) => {
    const [fotoSS1, setfotoSS1] = useState(Sorcery)
    const [fotoSS2, setfotoSS2] = useState(Sorcery)
    const [ward2, setWard2] = useState(ward)
    const { KDA, campeon, cs, duracion, fecha, items, jugadores, lvl, perkPrimaryStyle, perkSubStyle, summonerSpell, tipo, victoria, wards } = props
    
    const hoy =  Date.now()
    const fechaCreacion = new Date(fecha)
    const diffFechas = (hoy - fechaCreacion )
    const diffHoras = diffFechas/ (1000 * 60 * 60)
    const diffDias = diffFechas/ (1000 * 60 * 60 * 24)
    let resHaceCUantoCreado = ``
    const esVictoria = victoria ? 'victoria' : 'derrota'
    if (diffHoras < 24){
        //si las horas son menores a 20 le mando las horas
        resHaceCUantoCreado = `hace ${Math.floor(diffHoras)} horas`
    }else{
        if(Math.floor(diffDias) <= 1){
            resHaceCUantoCreado = `hace 1 día`

        }else{
            resHaceCUantoCreado = `hace ${Math.floor(diffDias)} días`
        }
    }
    if(diffDias >32){
        resHaceCUantoCreado = `hace ${Math.floor(diffFechas/ (1000 * 60 * 60 * 24 * 31))} días`
    }
    
    const duracionArr = duracion.toFixed(2).split('.')
    useEffect(() => {
        const fondo = document.getElementById(`${campeon}${KDA}${cs}`)
        const colorVictoria = document.getElementById(`${campeon}${KDA}${cs}1`) // el uno y el 2 es solo apra distinguirlos
        const statsButton = document.getElementById(`${campeon}${KDA}${cs}2`)
        if (victoria) {
            setWard2(ward)
            fondo.style.backgroundColor = '#a3cfec'
            fondo.style.borderColor = '#99b9cf'
            colorVictoria.style.color = '#1a78ae'
            colorVictoria.style.fontWeight = 'bold'
            statsButton.style.backgroundColor = '#64b1e4'
            statsButton.style.borderColor =  '#4aa1d2'
        } else {
            setWard2(wardRed)
            document.getElementById(`${campeon}${KDA}${cs}12`).style.backgroundColor = '#cea7a7'
            fondo.style.backgroundColor = '#e2b6b3'
            fondo.style.borderColor = '#cea7a7'
            colorVictoria.style.color = '#c6443e'
            colorVictoria.style.fontWeight = 'bold'
            statsButton.style.backgroundColor = '#e89d99'
            statsButton.style.borderColor =  '#d67b77'

        }
        switch (perkPrimaryStyle) {
            case 8100:
                setfotoSS1(Domination)
                break;
            case 8300:
                setfotoSS1(Inspiration)
                break;
            case 8000:
                setfotoSS1(Precision)
                break;
            case 8400:
                setfotoSS1(Resolve)
                break;
            default:
                break;
        }
        switch (perkSubStyle) {
            case 8100:
                setfotoSS2(Domination)
                break;
            case 8300:
                setfotoSS2(Inspiration)
                break;
            case 8000:
                setfotoSS2(Precision)
                break;
            case 8400:
                setfotoSS2(Resolve)
                break;
            default:
                break;
        }
    })
    const handleCLick = () => {
        document.getElementById('imgARotar').classList.toggle('rotate__180')
    }
    const KDARatio = (KDA[0] + KDA[2] / KDA[1]) //suma de las asistencias + las kills dividido las muertes
    return (
        <div id={`${campeon}${KDA}${cs}`} className='unapartida__container'>
            <div className='game__info '>
                <div className='gameType'>{tipo}  </div>
                <div className=''>{resHaceCUantoCreado}  </div>
                <div id={`${campeon}${KDA}${cs}12`} className='separador__unch'></div>
                <div id={`${campeon}${KDA}${cs}1`}> {esVictoria} </div>
                <div> {duracionArr[0]}m {duracionArr[1]}s </div>
            </div>
            <div className='ch__relevant__information champion__centrar'>
                <div className='fotos__container'>
                    <div className=''>
                        <img className='unaPartida__imgyo' src={`http://ddragon.leagueoflegends.com/cdn/10.16.1/img/champion/${campeon}.png`} alt="Icono" />
                    </div>
                    <div className='flex__column'>
                        <img className='spell' src={`http://ddragon.leagueoflegends.com/cdn/10.16.1/img/spell/${summonerSpell[0]}.png`} alt="" />
                        <img className='spell' src={`http://ddragon.leagueoflegends.com/cdn/10.16.1/img/spell/${summonerSpell[1]}.png`} alt="" />
                    </div>
                    <div className='flex__column'>
                        <img className='spell blacki runas__img' src={fotoSS1} alt="foto primera maestria" />
                        <img className='spell runas__img' src={fotoSS2} alt="foto segunda maestria" />
                    </div>
                </div>
                <Link to='/' className='div__ch__name__nuevoymejorado'>
                    <span className='span__ch__name__nuevoymejorado'> {campeon} </span>
                </Link>
            </div>
            <div className='ch__kda__container champion__centrar'>
                <div>
                    {KDA[0]} / <span className='color__rojo'>{KDA[1]}</span> / {KDA[2]}
                </div>
                <div className='ch__KDARatio'>
                    {KDARatio.toFixed(2)}:1 <span className='ch__KDARatio__span'>KDA</span>
                </div>
            </div>
            <div className='ch__stats'>
                <span>nivel {lvl} </span>
                <span>{cs} (3.4) CS</span>
                <span>C/KILLS 44%</span>
            </div>
            <div className='ch__items__container '>
                <div className='ch__items'>
                    {items.map((item, index) => {
                        if (item === 0) {
                            return <img key={`${item}${index}`} className='item__img' src={opacity} alt="" />
                        } else {
                            return <img key={`${item}${index}`} className='item__img' src={`http://ddragon.leagueoflegends.com/cdn/10.16.1/img/item/${item}.png`} alt="icono item" />
                        }
                    })}
                    <img className='item__img' src={tienda} alt="icono tienda" />
                </div>
                <div className='ch__wardesese'>
                    <img className='item__img__ward' src={ward2} alt="" />
                    {wards} wards puestos
                 </div>
            </div>
            <div className='summoners__display'>
                <div className='team__100'>
                    {jugadores.map((item, index) => {
                        if (index < 5) {
                            return <div key={`${Object.values(item)}${index}`} className='contenedor__jugadores'>
                                <img className='unJugador__ch__img' src={`http://ddragon.leagueoflegends.com/cdn/10.16.1/img/champion/${Object.values(item)}.png`} alt="plauyer icon" />
                                <Link to='/' className='unJugador__name__container' to='/'>
                                    <span className='unJugador__ch__name'> {Object.keys(item)} </span>
                                </Link>
                            </div>
                        }
                    })}
                </div>
                <div className='team__200'>
                {jugadores.map((item, index) => {
                        if (index >= 5) {
                            return <div key={`${Object.values(item)}${index}`} className='contenedor__jugadores'>
                                <img className='unJugador__ch__img' src={`http://ddragon.leagueoflegends.com/cdn/10.16.1/img/champion/${Object.values(item)}.png`} alt="plauyer icon" />
                                <Link to='/' className='unJugador__name__container' to='/'>
                                    <span className='unJugador__ch__name'> {Object.keys(item)} </span>
                                </Link>
                            </div>
                        }
                    })}
                </div>
            </div>
            <div onClick={handleCLick} id={`${campeon}${KDA}${cs}2`} className='statsButton'>
                <div className='content'>
                    <img id='imgARotar' className='flecha' src={flecha} alt="flecha"/>
                </div>
            </div>
        </div>
    )
}

export default UnaPartida