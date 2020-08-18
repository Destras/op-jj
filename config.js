const dotenv = require('dotenv')
dotenv.config();

const config = {
    port: process.env.PORT || 5000,
    env: process.ENV || 'production'
}

module.exports = config