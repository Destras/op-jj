import React, { useState, useEffect } from 'react'
import UnaPartida from '../components/unaPartida'
import DonutChart from './Donut__chart'
import buscar from '../assets/static/buscar.png'

import superior from '../assets/static/posiciones/top.png'
import tirador from '../assets/static/posiciones/adc.png'
import jungla from '../assets/static/posiciones/js.png'
import medio from '../assets/static/posiciones/mid.png'
import apoyo from '../assets/static/posiciones/sup.png'

import '../assets/components/Summoner__partidas.scss'
import '../assets/components/unaPartida.scss'

const Summoner__partidas = (props) => {
    const { partidasTotales, KDA, carril, partidas, totalAsesinatosGlobal, partidas3 } = props
    const [fotoLiga, setFotoLiga] = useState(["", ""])
    const [total, setTotal] = useState(5)
    const [click, setClick] = useState(0)
    const [text, setText] = useState(0)
    const fotoEle = (quien) => {
        switch (quien) {
            case 'TOP': { return superior }
            case 'BOT': { return tirador }
            case 'JUNGLE': { return jungla }
            case 'MID': { return medio }
            case 'MIDDLE': { return medio }
            case 'BOTTOM': { return tirador }
            case 'NONE': { return apoyo }
            default: return ''
        }
    }
    const handleVerMas = () => {
        let contenedor = document.getElementById('contenedor__partidas')
        let sumar = 0
        // saco al diferencia
        let mas = partidas.length - (total + 5)
        if (mas >= 0) {
            //si mas es mas grande que 0 significa que tengo almenos 5 para sumarle
            sumar = total + 5
        } else {
            // si es mas chico que 0 significa que tengo menos de 5 para sumarle y despues de eso no hay mas, mas es negativo y le sumo 5 que son los q voy poniendo
            sumar = total + mas + 5
            setClick(click + 1)
            setText(switcherino(click + 1))
        }
        // le pongo la suma a la altura para hacer la animacion
        contenedor.style.height = `${sumar * 107}px`
        setTotal(sumar)

    }
    const switcherino = (clicki) => {
        // un pequeño easter egg
        switch (clicki) {
            case 1: return <div>no hay mas partidas</div>
            case 2: return <div>no hay mas partidas</div>
            case 3: return <div>no hay mas partidas</div>
            case 4: return <div>no hay mas partidas</div>
            case 5: return <div>no enserio, no hay mas partidas</div>
            case 6: return <div>te estoy diciendo la verdad bro, no hay mas</div>
            case 7: return <div className='trampa'>
                esta bien pero no le digas a nadie :)
                <a className='trampa__lugar' target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=oHg5SJYRHA0">Al resto de partidas</a>
            </div>
        }
    }
    return (
        <section className='Summoner__partidas__container'>
            <div className='summoner__partidas__menu partidas__box'>
                <div className='summoner__partidas__menu__nav'>
                    <div className='summoner__partidas__menu__nav--active'>Total</div>
                    <div>Clasificatoria en solitario</div>
                    <div>Clasificatoria Flexible</div>
                </div>
                <div className='summoner__partidas__menu__input__Wraper bordeIquierdaPartidas'>
                    <input type="text" placeholder='Buscar Campeón' />
                    <img src={buscar} alt="buscar campeón!!!" />
                </div>
            </div>
            <div className='partidas__info__general'>
                <div className='info__donutChart '>
                    <span className='info__donutChart__total'>{partidasTotales[0]}T {partidasTotales[1]}V {partidasTotales[2]}L </span>
                    <div className='donutChart__info'>
                        <DonutChart value={Number((partidasTotales[2] * 100 / partidasTotales[0]).toFixed('0'))}></DonutChart>
                        <div className='donutChart__info__text'>
                            <span className='donutChart__info__text__KDA'>{KDA[0]} / <span className='spanredOjo'>{KDA[1]}</span> / {KDA[2]}</span>  <br />
                            <span> {((KDA[0] + KDA[2]) / KDA[1]).toFixed('1')}:1 <span className='spanredOjo'>({Math.floor((KDA[0] + KDA[2]) * 100 / totalAsesinatosGlobal)}%)</span></span>
                        </div>
                    </div>

                </div>
                <div className='partidas__info__nosequees '>
                    {partidas3.map((item) => {
                        return <div key={item.chName} className='partidas__info__unCh'>
                            <img className='partidas__info__unCh__img' src={`http://ddragon.leagueoflegends.com/cdn/10.16.1/img/champion/${item.chName}.png`} alt="foto campeon" />
                            <div className='partidas__info__unCh__info' >
                                <span>{item.chName}</span>
                                <div className='partidas__info__unCh__info__detalles' >
                                    <span className='ch__detalles'>
                                        {(item.ganadas * 100 / (item.partidas)).toFixed(0)}%
                                </span>
                                    <span>
                                        ({item.ganadas}V {item.partidas - item.ganadas}L)
                                </span>
                                    <span className='ch__kdaPromedio'>
                                        {((item.KDA[0] + item.KDA[2]) / item.KDA[1]).toFixed('1')} KDA
                                </span>
                                </div>
                            </div>
                        </div>
                    })}

                </div>
                <div className='partidas__info__posiciones'>
                    <span>Posición preferida (Rango)</span>
                    <div>
                        {carril.map((item) => {
                            const fotonga = fotoEle(item.name)
                            return <div className='posiciones__container' key={item.name}>
                                <img className='partidas__info__posiciones__img' src={fotonga} alt="foto de la liga uno" />
                                <div className='posiciones__container__info'>
                                    <span>{item.name}</span>
                                    <div className='posiciones__container__info__mini'>
                                        <span className='posiciones__azulito'> {Math.floor(item.jugadas * 100 / partidasTotales[0])}% </span>
                                        <span>Tasa de victoria</span>
                                        <span className='posiciones__azulito'> {item.winRate}% </span>
                                    </div>
                                </div>
                            </div>
                        })}
                    </div>

                </div>
            </div>
            <div>
                <div id='contenedor__partidas' style={{ height: '535px' }} className='partida__container'>
                    {partidas.map((item, index) => {
                        if (index < total) {
                            return <UnaPartida key={index} {...item}></UnaPartida>
                        }
                    })}
                </div>
                <div className='clickMas' onClick={handleVerMas}>
                    {click < 2
                        ? <div>ver mas</div>
                        : <div>
                            {text}
                        </div>
                    }
                </div>

            </div>
        </section>
    )
}

export default Summoner__partidas