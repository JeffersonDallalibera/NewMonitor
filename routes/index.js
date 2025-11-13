var express = require('express');
var router = express.Router();
var shell = require('shelljs');
var moment = require('moment');
moment.locale('pt-br');
const bodyParser = require("body-parser");
var request = require('request');

var incidentes = require('./../src/models/incidentes');
var alertas = require('./../src/models/alertas');
var contadores = require('./../src/models/contadores');
var db = require('./../src/models/db');

/* GET home page. */
router.get('/', function(req, res, next) {  

  (async function() {
    try {           
      //Bucando Incidentes  
      let pool = await db.pool
      let result = await pool.request()
      .query(incidentes.sqlBuscarIncidentes)

      //Trazendo Status do Sigaweb Cargolift
      let retorno = shell.exec('nc -z -v -w5 sigaweb.cargolift.com.br 443').stderr     
      var onlinecargo
      if (retorno.toString().trim() === 'Connection to sigaweb.cargolift.com.br 443 port [tcp/https] succeeded!'){
        onlinecargo = 1
      } else {
        onlinecargo = 0
      }             
            
      res.render('index', { title: 'ATSMonitor', incidentes: result, onlinecargo: onlinecargo, moment: moment });      
    } catch (err) {
      console.log(err);
    }
  })()

});

router.use(bodyParser.urlencoded({
  extended: true
}));
router.use(bodyParser.json());

router.get('/alertas', function(req, res, next) {  

  (async function() {
    try {                 
      let pool = await db.pool
      let result = await pool.request()
      .query(alertas.sqlBuscarAlertas)      
                 
      res.render('alertas', { title: 'ATSMonitor', alertas: result, moment: moment });      
    } catch (err) {
      console.log(err);
    }
  })()

});

router.get('/contadores', function(req, res, next) {  

  (async function() {
    try {                 
      let pool = await db.pool
      let result = await pool.request()
      .query(contadores.sqlBuscarContadores)      
                 
      res.render('contadores', { title: 'ATSMonitor', contadores: result, moment: moment });      
    } catch (err) {
      console.log(err);
    }
  })()

});

/* POST abrir chamado */
router.post('/abrirchamado', function(req, res, next) {
  var cliente = req.body.cliente
  var aplicacao = req.body.aplicacao  
  var incidente = req.body.incidente

  var objectJSON = {
    fields:{ 
      project:{
        key: 'ATSLOG'
      },
      summary: cliente+' '+aplicacao,
      description: 'Chamado aberto referente a aplicacao: '+aplicacao,
      issuetype:{
        name: 'Atendimento ATSMonitor'
      },
      labels:[        
        'ATSMonitor_'+aplicacao.replace(/\s/g, '_')
      ],
      customfield_11101:{ value: 'Integrações com Rastreadores' 
      }
    }
  };  

  username = "suporte.atslog",
  password = "@$tsl0G20",  
  auth = "Basic " + new Buffer.from(username + ":" + password).toString("base64");

  request({
    url: "http://192.168.1.60:8080/rest/api/2/issue/",
    headers : {
      "Authorization" : auth
    },
    method: "POST",
    json: true,
    body: objectJSON
  }, function (error, response, body){    
    if (!error && body.key) {
      (async function() {
      try {
        update = 'update Incidente set Inc_Ticket = \''+body.key+'\' where Inc_Codigo = '+incidente        
        //Bucando Incidentes  
        let pool = await db.pool        
        let result = await pool.request()
        .query(update)
        console.log(result.rowsAffected)        
        } catch (err) {
          console.log(err);
        }
      })()
      res.redirect('/');
    }
  })  
});

/* POST fixar incidente */
router.post('/fixarincidente', function(req, res, next) {    
  var operacao = req.body.operacao;  
  var incidente = req.body.incidente;
  (async function() {
    try {
      update = 'update Incidente set Inc_fixado = '+operacao+' where Inc_Codigo = '+incidente              
      //Bucando Incidentes  
      let pool = await db.pool        
      let result = await pool.request()
      .query(update)
      console.log(result.rowsAffected)        
      } catch (err) {
        console.log(err);
      }
      res.redirect('/');    
  })()        
});

router.post('/finalizaralerta', function(req, res, next) {    
  var usuario = req.body.usuario;
  var resolucao = req.body.resolucao;  
  var alerta = req.body.alerta;
  
  (async function() {
    try {
      update = 'update Alerta set Ale_Dat_Fim = getdate(), Ale_Solucao = CONCAT(\'Usuario: \', \''+usuario+'\', \', Solução: \', \''+resolucao+'\') where Ale_Codigo = '+alerta
      let pool = await db.pool        
      let result = await pool.request()
      .query(update)
      console.log(result.rowsAffected)        
      } catch (err) {
        console.log(err);
      }
      res.redirect('/alertas');    
  })()        
});

module.exports = router;