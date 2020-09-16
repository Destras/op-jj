const axios = require('axios')
const config = require('../../config')
const PartidasLib = require('../lib/partidasLib')
const arrFalse = require('../../trabajarCon')
// { la info de una cuenta
//     id: '3YeoNCgZGDQfyQSracOZB6H_38EzFG4s4O-BciSQBG3EIw',
//     accountId: '4zUoIKcUfR-_iMHKQT6pHxfXuuDFwSZ_013ORp20KY4I',
//     puuid: 'zAfhVLS406mZlWUMpY1oIpMPFKo_ck_sUISpsfefyuQ7jG6bG-Avk1N-synP7LDISDM9iqsQy3tZGg',
//     name: 'personicus',
//     profileIconId: 4022,
//     revisionDate: 1597517833000,
//     summonerLevel: 224
//   }

const headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/84.0.4147.125 Safari/537.36",
    "Accept-Language": "es-US,es-419;q=0.9,es;q=0.8,en;q=0.7,pt;q=0.6",
    "Accept-Charset": "application/x-www-form-urlencoded; charset=UTF-8",
    "Origin": "https://developer.riotgames.com",
    "X-Riot-Token": config.lolKey
}
var miInit = {
    method: 'GET',
    credentials: "include",
    headers: headers
};

const userToId = async (user) => {
    // esto trae un objeto con los diferentes ids que tiene una cuenta (como 4)
    const userIds = await axios.get(
        `https://la2.api.riotgames.com/lol/summoner/v4/summoners/by-name/${user}`,
        miInit)
    return userIds.data // este es el q voy a usar
}
const traerPartida = async (item) => {
    const resultado = await axios.get( // trae la liga victorias y esas cosas
        `https://la2.api.riotgames.com/lol/match/v4/matches/${item.gameId}`,
        miInit
    )
    return (resultado)
}
// mock data
const cuentaInfo = {
    "name": "personicus",
    "profileIconId": 4022,
    "summonerLevel": 225
}
const liga = {
    data: [
        {
            "leagueId": "cd63414a-a80f-4fc8-b118-66bd23ae286e",
            "queueType": "RANKED_SOLO_5x5",
            "tier": "GOLD",
            "rank": "I",
            "summonerId": "3YeoNCgZGDQfyQSracOZB6H_38EzFG4s4O-BciSQBG3EIw",
            "summonerName": "personicus",
            "leaguePoints": 0,
            "wins": 9,
            "losses": 27,
            "veteran": false,
            "inactive": false,
            "freshBlood": false,
            "hotStreak": false
        }
    ]

}
const errorMessageHandlerer = (numero) => {
    switch (numero) {
        case 429:
            return 'Error 429. Se excedió el limite de llamadas a la API. Esperar 2 Minutos'
        case 500:
            return 'Error 500. Error interno del ervidor'
        case 503 :
            return 'Error 503. Servicio no disponible'
        case 404:
            return 404
        case 403:
            return 'Error 403. Forbidden request'
        case 401 :
            return 'Error 401. La llave de la API esta vencida. Contactarse con un administrador'
        default:
            return 'No se que paso. ERROR FATAL. Que no panda el cunico. Nuestros desarrolladores están trabajando en este problema'
    }
}
class DataService {
    constructor() {
        this.partidasLib = new PartidasLib
    }
    //https://la2.api.riotgames.com/lol/match/v4/matchlists/by-account/${id.accountId} // te trae las partidas //trae el gameId
    //https://la2.api.riotgames.com/lol/match/v4/matches/${gameId} // una partida en particular
    ///lol/match/v4/timelines/by-match/{matchId} me trae el timeline (que paso por minuto)

    async getUserMaestries(user) {
        try {
            const id = await userToId(user)
            // te trae las partidas //trae el gameId
            //https://la2.api.riotgames.com/lol/match/v4/matches/${gameId}
            const maestrias = await axios.get(// trae la maestria de campeones
                `https://la2.api.riotgames.com/lol/champion-mastery/v4/champion-masteries/by-summoner/${id.id}`,
                miInit
            )
            const devolver = {
                liga: liga.data,
                maestria: maestrias.data,
                partidas: partidas.data,
                unaPartida: unaPartida.data
            }
            return devolver
        } catch (err) {
            return (err)
        }
    }

    async getPartidas(user) {
        try {
            //https://la2.api.riotgames.com/lol/summoner/v4/summoners/by-name/Dasant%20Ko para reques con espacio ponerle el %20

            const id = await userToId(user)
            const cuentaInfo = {
                name: id.name,
                profileIconId: id.profileIconId,
                summonerLevel: id.summonerLevel
            }
            const liga = await axios.get( // trae la liga victorias y esas cosas
                `https://la2.api.riotgames.com/lol/league/v4/entries/by-summoner/${id.id}`,
                miInit
            )
            const partidas = await axios.get(`
                https://la2.api.riotgames.com/lol/match/v4/matchlists/by-account/${id.accountId}`,
                miInit
            )
            const partidasObject = partidas.data.matches;
            const arrayFetchPartidas = []
            //minimo 3 que sino no anda
            for (let i = 0; i < 7; i++) { // creo un un array para la cantidad de fetchs que quiero hacer (para la api de desarrollo solo tengo 20 llamadas por 2 minutos asi q maximo 17(por que necesito otras 3 llamadas para otras cosas))
                if(partidasObject[i] !== undefined){
                    arrayFetchPartidas.push(traerPartida(partidasObject[i]))
                }
            }
            // hago muchso fetchs en paralelo y los espero
            const partida = await Promise.all(arrayFetchPartidas)
            // necesito agarrar la data con cual viene el amigo asi q lo transformo con este map
            const lasPartidas = partida.map((item) => {
                return item.data
            })
            // paso como segundo parametro id.name ya que si le pasas el nombre en minusculas al userToId te trae igual la cuenta, pero en el id.name esta en la forma original asi q le paso ese
            // ya que necesito su nombre tal cual aparece para buscarlo
            const devolverPartidas = this.partidasLib.analizarTodo(lasPartidas, id.name)
            const devolver = {
                cuenta: cuentaInfo,
                liga: liga.data,
                ...devolverPartidas,
                estatus2: 200
            }
            return devolver
        } catch (err) { // si algo me tira error mando un estado estatico, asi puedo demostrar lo q hice
            const devolverPartidas = this.partidasLib.analizarTodo(arrFalse.data.arrayPartidas)
            const errorCode = err.message.slice(err.message.length - 3)
            let errorMessages = errorMessageHandlerer(Number(errorCode))
            const devolver = {
                errorMessages,
                cuenta: cuentaInfo,
                liga: liga.data,
                ...devolverPartidas,
                estatus2: false
            }
            return devolver
        }
    }
}

module.exports = DataService
