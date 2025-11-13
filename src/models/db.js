var sql = require("mssql");

var config = {
  user: 'sa',
  password: '@@atslogistica123456',
  server: '192.168.1.7',
  database: 'ATSMonitor'    
};

var pool = (async function () {
	try {      
		const pool = await sql.connect(config)

		return pool
				
	} catch (err) {
		console.log(err);
	}
})();

module.exports.pool = pool