const axios = require('axios')
const config = require('../../config')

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

class DataService {
    //https://la2.api.riotgames.com/lol/match/v4/matchlists/by-account/${id.accountId} // te trae las partidas //trae el gameId
    //https://la2.api.riotgames.com/lol/match/v4/matches/${gameId} // una partida en particular
    ///lol/match/v4/timelines/by-match/{matchId} me trae el timeline (que paso por minuto)

    async getUserMaestries(user) {
        try {
            const id = await userToId(user)
            console.log(id)
            const liga = await axios.get( // trae la liga victorias y esas cosas
                `https://la2.api.riotgames.com/lol/league/v4/entries/by-summoner/${id.id}`,
                miInit
            )
            const partidas = await axios.get(`
                https://la2.api.riotgames.com/lol/match/v4/matchlists/by-account/${id.accountId}`,
                miInit
            )
            const unaPartida = await axios.get(`https://la2.api.riotgames.com/lol/match/v4/matches/893555174`,
                miInit
            )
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
}

module.exports = DataService
