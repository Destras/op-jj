intentando hacer andar una pagina con react y un servidor express
plantilla de servidor que sirve pagina de react

para hacerl oandar tira un npm start en el root y otro en la carpeta de client

el primero inicia el servidor en el puerto 5000 y el otro inicia la app de react en el puerto 8080


para subirlo a heroku cambiar en client/src/config el modo de development a deployment
cambiar en package.json script start: nodemon por start: node