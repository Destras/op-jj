const express = require('express')
const cors = require('cors')
const config = require('./config')

const path = require('path')


const app = express();

app.use(express.json())

if(config.env === 'development'){
    var allowedOrigins = ['http://localhost:8080'];
    app.use(cors({
        origin: function(origin, callback){
          if(allowedOrigins.indexOf(origin) === -1){
            var msg = 'The CORS policy for this site does not ' +
                      'allow access from the specified Origin.';
            return callback(new Error(msg), false);
          }
          return callback(null, true);
        }
      }));
}

//Serve the static files from the React app
app.use(express.static(path.join(__dirname, 'client/dist')));

// An api endpoint that returns a short list of items
app.get('/api/getList', (req,res) => {
    var list = ["item1", "item2", "item3"];
    res.json(list);
    console.log('Sent list of items');
});

// Handles any requests that don't match the ones above
app.get('*', (req,res) =>{
    res.sendFile(path.join(__dirname+'/client/dist/index.html'));
});

app.listen(config.port, (err) => {
    if (err) console.log(err);
    else console.log(`${config.env} server running on Port http://localhost:${config.port}`);
  });