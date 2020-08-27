import React,{ useState, useEffect } from 'react'

import Domination from '../assets/static/runas/domination.png'
import Inspiration from '../assets/static/runas/Whimsy.png'
import Precision from '../assets/static/runas/precision.png'
import Resolve from '../assets/static/runas/resolve.png'
import Sorcery from '../assets/static/runas/sorcery.png'

import runas from '../../runas'



const UnaPartida = (props) => {
    const [fotoSS1, setfotoSS1] = useState(Sorcery)
    const [fotoSS2, setfotoSS2] = useState(Sorcery)
    const { KDA, campeon, cs, duracion, fecha, items, jugadores, lvl, perkPrimaryStyle, perkSubStyle, summonerSpell, tipo, victoria, wards } = props
    useEffect(()=>{
        const fondo = document.getElementById('gano')
        if(victoria){
            fondo.style.backgroundColor = '#a3cfec'
            fondo.style.borderColor = '#99b9cf'
        }else{
            fondo.style.backgroundColor = '#e2b6b3'
            fondo.style.borderColor = '#cea7a7'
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
    const KDARatio = (KDA[0] + KDA[2] / KDA[1]) //suma ded las asistencias + las kills dividido las muertes
    console.log(victoria)
    return (
        <div id='gano' className='unapartida__container'>
            <div className='game__info '>
                <div className='gameType'>{tipo}  </div>
                <div className=''>10 dias  </div>
                <div className='separador__unch'></div>
                <div id='victoria'> victoria </div>
                <div> 12m 45s </div>
            </div> 
            <div className='ch__relevant__information champion__centrar'>
                <div className='fotos__container'>
                    <div className=''>
                        <img className='unaPartida__imgyo' src={`http://ddragon.leagueoflegends.com/cdn/10.16.1/img/champion/${campeon}.png`} alt="Icono" />
                    </div>
                    <div className='flex__column'>
                        <img className='spell' src={`http://ddragon.leagueoflegends.com/cdn/10.16.1/img/spell/${summonerSpell[0]}.png`} alt=""/>
                        <img className='spell' src={`http://ddragon.leagueoflegends.com/cdn/10.16.1/img/spell/${summonerSpell[1]}.png`} alt=""/>
                    </div>
                    <div className='flex__column'>
                        <img className='spell blacki runas__img' src={fotoSS1} alt="foto primera maestria"/>
                        <img className='spell runas__img' src={fotoSS2} alt="foto segunda maestria"/>
                    </div>
                </div>
                <span> {campeon} </span>
            </div>
            <div className='ch__kda__container champion__centrar'>
                <div>
                    {KDA[0]} / <span className='color__rojo'>{KDA[1]}</span> / {KDA[2]}
                </div>
                <div className='ch__KDARatio'>
                    {KDARatio.toFixed(2)}:1 <span className='ch__KDARatio__span'>KDA</span>
                </div>
            </div>
            <div className=''>

            </div>
            <div className=''>

            </div>
            <div className=''>

            </div>
        </div>
    )
}

export default UnaPartida