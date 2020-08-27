import React, { useState, useEffect } from 'react'
//iconos
import Resumen_ch from '../components/Resumen__ch'

import bronze from '../assets/static/ligas/BRONZE.png'
import challenger from '../assets/static/ligas/challenger.png'
import diamond from '../assets/static/ligas/diamond.png'
import gold from '../assets/static/ligas/gold.png'
import grandmaster from '../assets/static/ligas/grandmaster.png'
import iron from '../assets/static/ligas/iron.png'
import master from '../assets/static/ligas/master.png'
import platinum from '../assets/static/ligas/platinum.png'
import silver from '../assets/static/ligas/silver.png'
import sinLiga from '../assets/static/ligas/sinLiga.png'

import '../assets/components/Summoner__resumen.scss'

const Summoner__resumen = (props) => {
    const { estado } = props
    const [fotoSolo, setFotoSolo] = useState(sinLiga)
    const [fotoFlex, setFotoFlex] = useState(sinLiga)
    const [ligasolo, setligasolo] = useState()
    const [ligaFlex, setligaFlex] = useState()
    const ponerFoto = (quien, test) => {
        if(test){
            switch (quien) {
                case 'gold':{
                    setFotoSolo(gold)
                    break
                }
                case 'bronze':{
                    setFotoSolo(bronze)
                    break
                }case 'challenger':{
                    setFotoSolo(challenger)
                    break
                }case 'diamond':{
                    setFotoSolo(diamond)
                    break
                }case 'grandmaster':{
                    setFotoSolo(grandmaster)
                    break
                }case 'grand master':{
                    setFotoSolo(grandmaster)
                    break
                }
                case 'iron':{
                    setFotoSolo(iron)
                    break
                }case 'master':{
                    setFotoSolo(master)
                    break
                }case 'platinum':{
                    setFotoSolo(platinum)
                    break
                }case 'silver':{
                    setFotoSolo(silver)
                    break
                }
                default:{
                    setFotoSolo(sinLiga)
                    break
                }
            }
        }else{
            switch (quien) {
                case 'gold':{
                    setFotoFlex(gold)
                    break
                }
                case 'bronze':{
                    setFotoFlex(bronze)
                    break
                }case 'challenger':{
                    setFotoFlex(challenger)
                    break
                }case 'diamond':{
                    setFotoFlex(diamond)
                    break
                }case 'grandmaster':{
                    setFotoFlex(grandmaster)
                    break
                }case 'grand master':{
                    setFotoFlex(grandmaster)
                    break
                }
                case 'iron':{
                    setFotoFlex(iron)
                    break
                }case 'master':{
                    setFotoFlex(master)
                    break
                }case 'platinum':{
                    setFotoFlex(platinum)
                    break
                }case 'silver':{
                    setFotoFlex(silver)
                    break
                }
                default:{
                    setFotoFlex(sinLiga)
                    break
                }
            }
        }

    }
    useEffect(()=>{
        //en el estado nos peude venir un array de uno o dos
        //si es de dos el primero es si o si solo y el segundo es flex
        //si viene uno solo peude ser uno o el otro y en este algoritmo pregunto eso
        if(estado !== undefined || estado !== [] ){
            if(estado[0]!== undefined){
                if(estado[0].queueType.includes('SOLO')){
                    ponerFoto(estado[0].tier.toLowerCase(), true)
                    setligasolo(estado[0])
                    if(estado[1]!== undefined){
                        ponerFoto(estado[1].tier.toLowerCase(), false)
                        setligaFlex(estado[1])
                    }
                }else{
                    ponerFoto(estado[0].tier.toLowerCase(), false)
                    setligaFlex(estado[0])
                }
            }
        }
        
    },[])
    const estadoFalse = {
        'chName': 'Aatrox' ,
        'cs': [191.65, 6.7] ,
        'KDA': ['4.1:1','4.0 / 8.5 / 5.8'] ,
        'partidas':   5 ,
        'ganadasPorcentaje': 30
    }
    const arrEstadoFalos = [
        {
            'chName': 'Aatrox' ,
            'cs': [141.62, 2.7] ,
            'KDA': ['7.1:1','4.0 / 4.5 / 10.8'] ,
            'partidas':   14 ,
            'ganadasPorcentaje': 80
        },{
            'chName': 'Azir' ,
            'cs': [200.65, 6.7] ,
            'KDA': ['10.1:1','4.0 / 7.5 / 5.8'] ,
            'partidas':   21 ,
            'ganadasPorcentaje': 56
        },{
            'chName': 'Cassiopeia' ,
            'cs': [4.65, 7.8] ,
            'KDA': ['4.1:1','4.0 / 4.5 / 5.8'] ,
            'partidas':   7 ,
            'ganadasPorcentaje': 21
        },{
            'chName': 'Heimerdinger' ,
            'cs': [4.65, 7.8] ,
            'KDA': ['23.1:1','2.0 / 1.5 / 7.8'] ,
            'partidas':   112 ,
            'ganadasPorcentaje': 21
        },{
            'chName': 'Lulu' ,
            'cs': [4.65, 7.8] ,
            'KDA': ['3.1:1','4.0 / 4.5 / 5.8'] ,
            'partidas':   84 ,
            'ganadasPorcentaje': 95
        }
    ]
    return(
        <section className='summoner__resumen__container'>
            {ligasolo ? 
                <div className='resumen__solo Box'>
                <div className='resumen__img__wraper'>
                    <img className='resumen__img__wraper__img' src={fotoSolo} alt="foto Liga"/>
                </div>
                <div className='summoner__liga__status'>
                    <div className='texto__once'>Clasificatoria en solitario</div> 
                    <div className='liga__particular'> {ligasolo.tier} {ligasolo.rank} </div>
                    <div> <i className='negrita'>{ligasolo.leaguePoints} LP</i> / {ligasolo.wins}V {ligasolo.losses}L </div>
                    <div> Tasa de victoria {(ligasolo.wins * 100 / (ligasolo.losses + ligasolo.wins)).toFixed(0)}% </div>
                    <div>Los Capitanes de Soraka</div>
                </div>
            </div>
            : <div className='resumen__solo Box'>
                <div className='resumen__img__wraper'>
                    <img className='resumen__img__wraper__img' src={fotoSolo} alt="foto Liga"/>
                </div>
                <div className='summoner__liga__status'>
                    <div className='texto__once'>Clasificatoria en solitario</div> 
                    <div>UNRANKED</div>
                </div>
            </div>}
            
            {ligaFlex ? 
                <div className='resumen__solo Box'>
                    <div className=' resumen__flex__img'>
                        <img className='resumen__flex__img' src={fotoFlex} alt="foto Liga"/>
                    </div>
                    <div className='summoner__liga__status resumen__flex'>
                        <div className='texto__once'>Clasificatoria en solitario</div> 
                        <div className='liga__particular'> {ligaFlex.tier} {ligaFlex.rank} </div>
                        <div> <i className='negrita'>{ligaFlex.leaguePoints} LP</i> / {ligaFlex.wins}V {ligaFlex.losses}L </div>
                        <div> Tasa de victoria {(ligaFlex.wins * 100 / (ligaFlex.losses + ligaFlex.wins)).toFixed(0)}% </div>
                    </div>
                </div>
            : <div className='resumen__solo Box'>
                <div className=' resumen__flex__img'>
                    <img className='resumen__flex__img' src={fotoFlex} alt="foto Liga"/>
                </div>
                <div className='summoner__liga__status resumen__flex'>
                    <div className='texto__once'>Clasificatoria en solitario</div> 
                    <div>UNRANKED</div>
                </div>
            </div>}
            <div className='resumen__partidas'>
                <div className='resumen__selector'>
                    <div className='resumen__selector--normal resumen__derecha resumen__derecha--active'>Total</div>
                    <div className='resumen__selector--normal resumen__derecha'>Clasificatoria en solitario</div>
                    <div className='resumen__selector--normal'>Clasificatoria Flexible</div>
                </div>
                <div className='resumen__partidas__historial'>
                    {arrEstadoFalos.map((item)=>{
                    return  <Resumen_ch key={item.chName} {...item} ></Resumen_ch>
                    })}
                </div>
            </div>
            <div className='resumen__amigos'>

            </div>
        </section>
    )
}

export default Summoner__resumen