const summonerSpells = require('../utils/summonerSpells')
const champions = require('../utils/champions')

// me agarra las partidas jguadas por un summoner y crea json con la info que necesito msotrar
class PartidasLib {
    analizarTodo(arrPartidas, user = 'personicus') {

        const KDAAcum = (array,anotherArr) => {
            const K = array[0] + anotherArr[0]
            const D = array[1] + anotherArr[1]
            const A = array[2] + anotherArr[2]
            return [K,D,A]
        }
        const partidasTotales23 = (arr, verdad )=>{
            if(verdad){
                const jugadas = arr[0] + 1
                const ganadas = arr[1] + 1
                const perdidas = arr[2]
                return [jugadas,ganadas,perdidas]
            }else{
                const jugadas = arr[0] + 1
                const ganadas = arr[1]
                const perdidas = arr[2] + 1
                return [jugadas,ganadas,perdidas]
            }
        }
        const sortLineas = (arr) => {
            var sortable = [];
            for (var item in arr) {
                sortable.push([item, arr[item]]);
            }
            sortable.sort(function(a, b) {
                return b[1].jugadas -  a[1].jugadas
            });
            const winrate1 = Number((sortable[0][1].ganadas * 100 / ( sortable[0][1].jugadas)).toFixed(0))
            const winrate2 = Number((sortable[1][1].ganadas * 100 / ( sortable[1][1].jugadas)).toFixed(0))
            return [{name: sortable[0][0], jugadas: sortable[0][1].jugadas, winRate: winrate1},{name: sortable[1][0],jugadas: sortable[1][1].jugadas, winRate: winrate2}]
        }
        const asignarJugadores = (arr, jugadores) => {
            // { 'CapitanPetro': 'Lissandra' }, ejemplo de uno
            return arr.map((item)=>{
                //busco los stats del jugador asi tengo el id del campeon
                const elAmigo = jugadores.find((buscar)=>{
                    if(buscar.participantId === item.participantId){
                        return buscar
                    }
                })
                // en el nombre del summoner le asigno el campeon en el valor del champion id
                return {[item.player.summonerName]: champions[elAmigo.championId]}
            })
            
        }

        let historialAcum = []

        let summonerPartidasData = {
            partidasTotales: [0,0,0],
            KDA: [0,0,0],
            carril: [{},{}],
            partidas: [],
            totalAsesinatosGlobal: 0
        }
        let LineaAcum = {
            MID: {jugadas:0,ganadas:0},
            MIDDLE: {jugadas:0,ganadas:0},
            TOP: {jugadas:0,ganadas:0},
            JUNGLE: {jugadas:0,ganadas:0},
            BOT: {jugadas:0,ganadas:0},
            BOTTOM: {jugadas:0,ganadas:0},
            NONE: {jugadas:0,ganadas:0}
        }
        
        arrPartidas.map((item, index)=>{
            // mi participantId y el resto de datos porr las dudas
            const gameDuration = item.gameDuration / 60
            const yo = item.participantIdentities.find( (buscar) => {if(buscar.player.summonerName === user){return buscar}})
            //mi data de la partida
            const miPosicion =  item.participants.find((buscar) => {if(buscar.participantId === yo.participantId){return buscar}})
            
            // me traigo las kills, deaths , assists y le hago un acum
            const KDA = KDAAcum(summonerPartidasData.KDA,[miPosicion.stats.kills,miPosicion.stats.deaths,miPosicion.stats.assists])
            summonerPartidasData = {...summonerPartidasData, KDA:KDA }

            //me traigo el primer team y pregunto si gano o no y le asigno el team qu es 100 o 200
            const quienGano = item.teams[0].win === 'Win' ? 100 : 200
            // llamoa la funcion que le agrega data al acum
            const partidasTotales = partidasTotales23(summonerPartidasData.partidasTotales, quienGano ===miPosicion.teamId ) // parametros un array y el true o false que sale de esa pregunta
            summonerPartidasData = {...summonerPartidasData, partidasTotales:partidasTotales  } // le asigno al data
            
            //un acum para la cantidad de jugadas por posicion y la cantidad ganadas
            const asignarLineaAcum = LineaAcum[miPosicion.timeline.lane].jugadas + 1 // aca hay error
            let asignarLineaAcum2 = LineaAcum[miPosicion.timeline.lane].ganadas
            if(quienGano === miPosicion.teamId){
                asignarLineaAcum2 = asignarLineaAcum2 + 1
            }
            LineaAcum = {...LineaAcum, [miPosicion.timeline.lane]: {jugadas:asignarLineaAcum, ganadas:asignarLineaAcum2} }
            
            //saco el nombre del summoner spell y del campeon
            const sSPell = [summonerSpells[miPosicion.spell1Id],summonerSpells[miPosicion.spell2Id]]
            const campeon = champions[miPosicion.championId]

            //funcion me trae un array de los jugadores con el formato que yo quiero
            const jugadoresArr = asignarJugadores(item.participantIdentities, item.participants)

            const yoStates = miPosicion.stats
            // me traigo los numeros de los items
            const itemsArr =[yoStates.item0,yoStates.item1,yoStates.item2,yoStates.item3,yoStates.item4,yoStates.item5,yoStates.item6]
            //hago un acum de todas las kills para un dato que necesito
            item.participants.map((jugadorItem) => {
                summonerPartidasData = {...summonerPartidasData, totalAsesinatosGlobal: summonerPartidasData.totalAsesinatosGlobal + jugadorItem.stats.kills}
            })
            
            //asigno el strign del titulo de tipo de partida
            //  CS POR GAME miPosicion.stats.totalMinionsKilled +miPosicion.stats.neutralMinionsKilledTeamJungle +miPosicion.stats.neutralMinionsKilledEnemyJungle
            const tipo = item.queueId === 420 ? 'Clasificatoria solo 5vs5' : 'Clasificatoria flexible 5:5'
            const dar = {
                summonerSpell:sSPell,
                campeon,
                items:itemsArr,
                tipo,
                wards: miPosicion.stats.wardsPlaced,
                fecha: item.gameCreation ,
                victoria: quienGano ===miPosicion.teamId ,
                duracion: gameDuration ,
                perkPrimaryStyle: miPosicion.stats.perkPrimaryStyle ,
                perkSubStyle: miPosicion.stats.perkSubStyle ,
                KDA:[miPosicion.stats.kills,miPosicion.stats.deaths,miPosicion.stats.assists] ,
                lvl: miPosicion.stats.champLevel,
                cs:  miPosicion.stats.totalMinionsKilled +miPosicion.stats.neutralMinionsKilledTeamJungle +miPosicion.stats.neutralMinionsKilledEnemyJungle,
                jugadores: jugadoresArr
            }
            summonerPartidasData.partidas.push(dar)

            const arrIndex = historialAcum.findIndex((item,index) => item.chName === campeon)
            const sumar = quienGano ===miPosicion.teamId ? 1 : 0
            // me fijo si esta
            if(arrIndex !== -1){//si esta hago estas oepraciones
                const kdas = [historialAcum[arrIndex].KDA[0] +miPosicion.stats.kills,historialAcum[arrIndex].KDA[1] +miPosicion.stats.deaths,historialAcum[arrIndex].KDA[2] +miPosicion.stats.assists ]
                const promedioCs =Number(((miPosicion.stats.totalMinionsKilled +miPosicion.stats.neutralMinionsKilledTeamJungle +miPosicion.stats.neutralMinionsKilledEnemyJungle)/ gameDuration))
                historialAcum[arrIndex] = {
                    chName: campeon,
                    cs: [historialAcum[arrIndex].cs[0] + miPosicion.stats.totalMinionsKilled +miPosicion.stats.neutralMinionsKilledTeamJungle +miPosicion.stats.neutralMinionsKilledEnemyJungle, historialAcum[arrIndex].cs[1] + promedioCs ]  ,
                    KDA: kdas,
                    partidas: historialAcum[arrIndex].partidas +  1 ,
                    ganadas: historialAcum[arrIndex].ganadas +  sumar,
                    queueId:item.queueId

                }
            }else{// si no esta hago estas operaciones
                historialAcum = [...historialAcum, {
                    chName: campeon,
                    cs:[miPosicion.stats.totalMinionsKilled +miPosicion.stats.neutralMinionsKilledTeamJungle +miPosicion.stats.neutralMinionsKilledEnemyJungle, Number((miPosicion.stats.totalMinionsKilled +miPosicion.stats.neutralMinionsKilledTeamJungle +miPosicion.stats.neutralMinionsKilledEnemyJungle/ gameDuration))],
                    KDA:[miPosicion.stats.kills,miPosicion.stats.deaths,miPosicion.stats.assists],
                    partidas: 1,
                    ganadas: sumar,
                    queueId:item.queueId
                }]
            }
            




        }) 
        const lineas = sortLineas(LineaAcum)
        summonerPartidasData = {...summonerPartidasData, carril: lineas }
        return {historialAcum, summonerPartidasData}
    }
}

module.exports = PartidasLib


// info para summoner__resumen por partidas

// mandarlo dentro de una variable llamada historialAcum
// 'chName': 'Aatrox', // el nombre
//'cs': [141.62, 2.7], el promedio de cs
//'KDA': ['7.1:1', '4.0 / 4.5 / 10.8'], promedio de kda
//'partidas': 14, ganadas 
//'ganadasPorcentaje': 80 porcenraje de ganadas


//summoner__partidas meter en summonerPartidasData
// PartidasTotales [10, 2, 8] k d a
// KDA promedio de kda
// const unCarril = {name: 'Superior',jugadas: 30,winRate: 33} lista de carriles mas jugadosSuperior las lienas son exactamente con este nombre  Superior Tirador Jungla Medio Apoyo
// carril [unCarril, unCarril] 
// arrEj // un array con los datos de las partidas que jugue

//  una partida que jugue
// { // 440 flex y 420 ranked solo/duo
//     tipo: 'Clasificatoria solo 5vs5',
//     fecha: 1597541723695,
//     victoria: true,
//     duracion: 19.61,
//     campeon: 'Aatrox',
//     summonerSpell: ['SummonerFlash', 'SummonerMana'],
//     perkPrimaryStyle: 8400,
//     perkSubStyle: 8200,
//     KDA: [3, 1, 8],
//     lvl: 11,
//     cs: 64,
//     items: [0, 3853, 2055, 3057, 1052, 3020, 3364],
//     wards: 6,
//     jugadores: [
//         { 'CapitanPetro': 'Lissandra' },
//         { 'personicus': 'Darius' },
//         { 'Strikor': 'Senna' },
//         { 'HG Eat Breads': 'Volibear' },
//         { 'Pixan': 'LeeSin' },
//         { 'DoNotBeSad': 'Camille' },
//         { 'CoHe AmairNog': 'Yone' },
//         { 'CoHe Yosh1': 'Yuumi' },
//         { 'CoHe I am Liso': 'Darius' },
//         { 'Camazoth': 'Yasuo' }
//     ]
// }
