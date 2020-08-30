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
    const resultado = await  axios.get( // trae la liga victorias y esas cosas
          `https://la2.api.riotgames.com/lol/match/v4/matches/${item.gameId}`,
          miInit
      )
      return(resultado)
  }
  // mock data
  const cuentaInfo = {
    "name": "chese890",
    "profileIconId": 4409,
    "summonerLevel": 325
}
const liga ={ data:[
    {
        "leagueId": "cd63414a-a80f-4fc8-b118-66bd23ae286e",
        "queueType": "RANKED_SOLO_5x5",
        "tier": "GOLD",
        "rank": "III",
        "summonerId": "ctn5FtwoBB14SjNxZf8lUa_683jPHHschM6zgvOV6-iyOA",
        "summonerName": "chese890",
        "leaguePoints": 0,
        "wins": 308,
        "losses": 320,
        "veteran": false,
        "inactive": false,
        "freshBlood": false,
        "hotStreak": false
    },
    {
        "leagueId": "64c2adb2-f1a4-4803-a7d7-cdbf4716f239",
        "queueType": "RANKED_FLEX_SR",
        "tier": "SILVER",
        "rank": "I",
        "summonerId": "ctn5FtwoBB14SjNxZf8lUa_683jPHHschM6zgvOV6-iyOA",
        "summonerName": "chese890",
        "leaguePoints": 100,
        "wins": 50,
        "losses": 56,
        "veteran": false,
        "inactive": false,
        "freshBlood": false,
        "hotStreak": false,
        "miniSeries": {
            "target": 3,
            "wins": 1,
            "losses": 2,
            "progress": "WLLNN"
        }
    }
]}

class DataService {
    constructor(){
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
        try{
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
            for(let i = 0; i < 7; i++){ // cre0 un un array para la cantidad de fetchs que quiero hacer
                arrayFetchPartidas.push(traerPartida(partidasObject[i]))
            }
            // hago muchso fetchs en paralelo y los espero
            const partida = await Promise.all(arrayFetchPartidas)
            // necesito agarrar la data con cual viene el amigo asi q lo transformo con este map
            const lasPartidas = partida.map((item)=>{
                return item.data
            })
            const devolverPartidas = this.partidasLib.analizarTodo(lasPartidas, user)


            const devolver = {
                cuenta: cuentaInfo,
                liga: liga.data,
                ...devolverPartidas,
                estatus2: 200
            }
            return devolver 
        }catch (err){ // si algo me tira error mando un estado estatico, asi puedo demostrar lo q hice
            const devolverPartidas = this.partidasLib.analizarTodo(arrFalse.data.arrayPartidas)

            console.log("error del lol",err)
            console.log('enviado falso')
            const devolver = {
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
