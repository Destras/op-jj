const express = require('express')
const DataService = require('../service/data')



function dataAPI(app) {
    const router = express.Router()
    app.use('/api/lol', router)

    const dataService = new DataService()

    router.get('/', (req, res) => {
        const list = [1, 2, 3, 4, 5]
        res.json(list)
    })

    router.get('/:user', async (req, res) => {
        const { user } = req.params
        try {
            const response = await dataService.getUserMaestries(user)
            res.status(200).json({
                data: response, // importante el .data
                message: 'info del user'
            })
            console.log('buena')
        } catch (error) {
            console.error(error)
        }
    })

}

module.exports = dataAPI