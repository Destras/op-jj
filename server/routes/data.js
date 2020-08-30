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
            const response = await dataService.getPartidas(user)
            res.status(200).json({
                data: response, // importante el .data
                message: 'info del user'
            })
            console.log('info enviada')
        } catch (error) {
            console.error(error)
        }
    })

}

module.exports = dataAPI