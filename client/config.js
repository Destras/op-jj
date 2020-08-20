const config = {
    env: 'development', // esto es necesario ya que el proxy no me anda
    idioma: "es_AR",
    version: "10.16.1", //https://ddragon.leagueoflegends.com/api/versions.json aca se chequea
    userEjemplo: "3YeoNCgZGDQfyQSracOZB6H_38EzFG4s4O-BciSQBG3EIw"
}
// no anda el cors para el puerto 5000 asi q lo uso para traerme datos, pero tengo q sacarlo para deployment ya
// que este anda con un simple /api/list
const URL = config.env === 'development' ? 'http://localhost:5000' : ''

export { URL }

export default config