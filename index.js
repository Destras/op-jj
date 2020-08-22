const express = require('express')
const config = require('./config')

const dataAPI = require('./server/routes/data')

const path = require('path')


const app = express()

app.use(express.json())

// no se bro supeustamente deberia andar
// si estoy trabajando en mi pc esto se activa ya que ahi un .env,
//en cambio en el server no hay asi que no se activa
if(config.env === 'development'){
    app.use(function(req, res, next) {
        res.header("Access-Control-Allow-Origin", "*");
        res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
        next();
    });
}

//sirve mi carpeta dist creada por webpack
app.use(express.static(path.join(__dirname, 'client/dist')))

dataAPI(app)

app.get('/api/getList', (req,res) => {
    var list = ["item1", "item2", "item3"];
    res.json(list);
    console.log('Sent list of items');
});

// sirve el html a cualquier otro endpoint
app.get('*', (req,res) =>{
    res.sendFile(path.join(__dirname+'/client/dist/index.html'))
});

app.listen(config.port, (err) => {
    if (err) console.log(err);
    else console.log(`${config.env} server running on Port http://localhost:${config.port}`)
  });