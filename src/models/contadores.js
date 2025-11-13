module.exports.sqlBuscarContadores = `
select   
	UMo.Mon_Cliente as Mon_Cliente, 
	UMo.Mon_Versao as Mon_Versao,
	UMo.Mon_Aplicacao as Mon_Aplicacao,	
    UMo.Mon_Valor_Int as Mon_Valor_Int,	
    coalesce(MCo.Mon_Tolerancia_Valor_Int, MCoPadrao.Mon_Tolerancia_Valor_Int, 0) as Mon_Tolerancia,	
	coalesce(Mon_Dat_Pacote, Mon_Data) as Ultimo_Sinal_Vida
from ATSMonitor.dbo.Ultimo_Monitoramento UMo (nolock)	
left join MonitorConfiguracao MCo (nolock) on MCo.Mon_aplicacao = UMo.Mon_Aplicacao and MCo.Mon_cliente = UMo.Mon_Cliente
left join MonitorConfiguracao MCoPadrao (nolock) on MCoPadrao.Mon_Aplicacao = UMo.Mon_Aplicacao and MCoPadrao.Mon_Cliente = 'Padrão ATSLog'
where Mon_Tolerancia = 0
order by Mon_Cliente`

