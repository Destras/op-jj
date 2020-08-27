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

const Summoner__partidas = () => {
    const [fotoLiga, setFotoLiga] = useState(["", ""])
    //lso q me vienen por props
    const PartidasTotales = [10, 2, 8]
    const KDA = ['7.3 / 6.5 / 8.2', '2.38:1', 67]
    const unCarril = {
        name: 'Superior',
        jugadas: 30,
        winRate: 33
    }
    const carril = [unCarril, unCarril]

    const ejemploCH = {
        chName: 'Aatrox',
        chPorcen: [1, 6],
        KDAPromedio: 4.57
    }
    const arrEj = [ejemploCH, ejemploCH, ejemploCH]
    const unaPartidaEjemplo = { // 440 flex y 420 ranked solo/duo
        tipo: 'Clasificatoria solo 5vs5',
        fecha: 1597541723695,
        victoria: true,
        duracion: 19.61,
        campeon: 'Aatrox',
        summonerSpell: ['SummonerFlash', 'SummonerMana'],
        perkPrimaryStyle: 8400,
        perkSubStyle: 8200,
        KDA: [3, 1, 8],
        lvl: 11,
        cs: 64,
        items: [3003, 3853, 2055, 3057, 1052, 3020, 3364],
        wards: 6,
        jugadores: [
            { 'CapitanPetro': 127 },
            { 'personicus': 122 },
            { 'Strikor': 235 },
            { 'HG Eat Breads': 106 },
            { 'Pixan': 64 },
            { 'DoNotBeSad': 164 },
            { 'CoHe AmairNog': 777 },
            { 'CoHe Yosh1': 350 },
            { 'CoHe I am Liso': 122 },
            { 'Camazoth': 157 }
        ]
    }
    const grupoPartidasEjemplo = [unaPartidaEjemplo]

    const fotoEle = (quien) => {
        switch (quien) {
            case 'Superior': { return superior }
            case 'Tirador': { return tirador }
            case 'Jungla': { return jungla }
            case 'Medio': { return medio }
            case 'Apoyo': { return apoyo }
            default: return ''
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
                    <span className='info__donutChart__total'>{PartidasTotales[0]}T {PartidasTotales[1]}V {PartidasTotales[2]}L </span>
                    <div className='donutChart__info'>
                        <DonutChart value={80}></DonutChart>
                        <div className='donutChart__info__text'>
                            <span className='donutChart__info__text__KDA'>{KDA[0]}</span>  <br />
                            <span> {KDA[1]} ({KDA[2]}%)</span>
                        </div>
                    </div>

                </div>
                <div className='partidas__info__nosequees '>
                    {arrEj.map((item) => {
                        return <div key={item.chName} className='partidas__info__unCh'>
                            <img className='partidas__info__unCh__img' src={`http://ddragon.leagueoflegends.com/cdn/10.16.1/img/champion/${item.chName}.png`} alt="foto campeon" />
                            <div className='partidas__info__unCh__info' >
                                <span>{item.chName}</span>
                                <div className='partidas__info__unCh__info__detalles' >
                                    <span className='ch__detalles'>
                                        {(item.chPorcen[0] * 100 / (item.chPorcen[0] + item.chPorcen[1])).toFixed(0)}%
                                </span>
                                    <span>
                                        ({item.chPorcen[0]}V {item.chPorcen[0]}L)
                                </span>
                                    <span className='ch__kdaPromedio'>
                                        {item.KDAPromedio} KDA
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
                                        <span className='posiciones__azulito'> {item.jugadas}% </span>
                                        <span>Tasa de victoria</span>
                                        <span className='posiciones__azulito'> {item.winRate}% </span>
                                    </div>
                                </div>
                            </div>
                        })}
                    </div>

                </div>
            </div>
            <div className='partida__container'>
                {grupoPartidasEjemplo.map((item)=>{
                    return <UnaPartida {...item}></UnaPartida>
                })}
                
            </div>
        </section>
    )
}

export default Summoner__partidas