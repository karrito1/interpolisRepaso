# creacion del proyecto de interpolice#

## herramientas

gestor:mysql- maria db
node js: js stalonde - instalando en mi pc => en consol \_:node -v
express framework node js => gestionar apis usando protoco http
nodemon :plugin para usar desarrlo no se usa en produccion
mysql : gestionar las interaciones con la db - orm (sequelize)
cors :plugin para la gestion de cors
env : variables globales del proyecto (credenciales rutas)

### herramientas FRONT

css: framework bostrap
BUNDLER :vite --(webpack)
vainilla js

#### paso a paso

- iniciar el proyecto con node js. "npm init"
- instalar los paquetes requeridos :"npm install nodemon mysql2 cors env express".
- configuracion el control de version del codigo :
- iniciar el seguimiento del repositorio git init add
- conectamso el repositorio de la nube al local : git remote add origin https://github.com/karrito1/Interpolice-3064749.git
- local git commit . m "inicio del primer"
- remota :git push -u origin main
- revison del pack.json verficar las dependencias
- modificacion el pack para su ejecucion
- "start": "node index.js" este es modo produccion,
- "dev":"nodemon index.js" este es en modo desarrollo o developer,

##### Codificacion del proyecto

- crear el archivo principal :index.js
  -configurar los plugis basicos :nodemons,corss hacer la primeraa prueba
  npm run dev (modo desarrollador npm start (modo produccion))

#### creacion del modulo ala base de datos

importamos la libreria

### codificacion del modulo

## implementacion de arquitectura por capas(N-INTER)

CONTROLLER:controlador maneja la logica del servico
ROUTES se encarga de contruir los endpoints o rutas de la api
podemos inyectar los middlewares
MODELS: se encarga la interacion (consultas ) con el sgbd implementa la logica del servico
MIDDLEWARES: es una capa intermedia entre cliente api "validar token , validar por cors"
HELPERS:ayudantes de errores
