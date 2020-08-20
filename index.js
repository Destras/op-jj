const express = require('express')
const config = require('./config')

const dataAPI = require('./server/routes/data')

const path = require('path')


const app = express()

app.use(express.json())

// no se bro supeustamente deberia andar
// si estoy trabajando en mi pc esto se activa ya que ahi un .env,
//en cambio en el server no hay asi que no se activa
// esto desactiva el cors para el puerto 8080 asi puedo hacer peticiones a este servidor dsde ese puerto en desarollo

if(config.env === 'development'){
    const cors = require('cors')
    console.log('mode development')
    var allowedOrigins = ['http://localhost:8080','http://localhost:5000'] // no olvidarse poner bien los puertos....
    app.use(cors({
        origin: function(origin, callback){
          if(allowedOrigins.indexOf(origin) === -1){
            var msg = 'The CORS policy for this site does not ' +
                      'allow access from the specified Origin.';
            return callback(new Error(msg), false);
          }
          return callback(null, true)
        }
      }));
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