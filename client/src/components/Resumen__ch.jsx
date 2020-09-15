import React, {useEffect} from 'react'
import '../assets/components/Resumen_ch.scss'

const Resumen_ch = ( props ) => {
    const { chName, cs, KDA, partidas, ganadas } = props
    const ganadasPorcentaje = ganadas * 100 / partidas
    useEffect(()=>{
        //si la taasa de victorias es mayor a 75 se lo pongo con un color rojo hermoso
        if(ganadasPorcentaje > 75){
            document.getElementById(`${chName}porsentaje`).classList.add('ch__resumen__victorias')
        }
        if(((KDA[0] + KDA[2]) / KDA[1]) >= 4 && ((KDA[0] + KDA[2]) / KDA[1])    < 7 ){
            document.getElementById(chName).classList.add('ch__resumen__KDA__azulito')
        }
        if(((KDA[0] + KDA[2]) / KDA[1])    > 7){
            document.getElementById(chName).classList.add('ch__resumen__KDA__amarelo')
        }
    })
    return (
        <div className='resumen__ch'>
            <div className='ch__img__container'>
                <img className='ch__img' src={`http://ddragon.leagueoflegends.com/cdn/10.16.1/img/champion/${chName}.png`} alt="foto campeon"/>
            </div>
            <div className='flexi ch__name'>
                <span className='ch__name__name'>{chName}</span>
                <span className='ch__resumen__doce'> CS {(cs[0] / partidas).toFixed(2)} ({(cs[1]/ partidas).toFixed(2) })</span>
            </div>
            <div className='flexi ch__kda'>
                <span id={chName} className='ch__resumen__KDA' >{((KDA[0] + KDA[2]) / KDA[1]).toFixed('2')}:1 KDA</span>
                <span className='ch__resumen__doce'>{(KDA[0] / partidas).toFixed('1')}/{(KDA[1] / partidas).toFixed('1')}/{(KDA[2] / partidas).toFixed('1')}</span>
            </div>
            <div className='flexi ch__partidas'>
                <span id={`${chName}porsentaje`} className='ch__resumen__ganadas'>{ganadasPorcentaje.toFixed('0')}%</span>
                <span className='ch__resumen__once'>{partidas} jugado</span>
            </div>
        </div>
    )
}

export default Resumen_ch