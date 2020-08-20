const dotenv = require('dotenv')
dotenv.config();

const config = {
    // el process.env.PORT tiene q estar siempre para que heroku trabaje con servidor
    port: process.env.PORT || 5000, 
    env: process.env.ENV || 'production',
    lolKey: process.env.LOLAPIKEY
}

module.exports = config