module.exports.sqlBuscarAlertas = `
select   
    Ale.Ale_Codigo as Ale_Codigo,
	Ale.Mon_Cliente as Mon_Cliente, 
    Ale.Mon_Versao as Mon_Versao,
    Ale.Ale_Dat_Inicio as Ale_Dat_Inicio,
	Ale.Ale_Metodo as Ale_Metodo,    
    Ale.Ale_Descricao as Ale_Descricao,
    Ale.Ale_Detalhe as Ale_Detalhe	
from ATSMonitor.dbo.Alerta Ale (nolock)
where Ale_Silenciado = 0
and Ale_Dat_Fim is null
order by Mon_Cliente, Ale_Dat_Inicio`

