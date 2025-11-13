module.exports.sqlBuscarIncidentes = `
select   
	Inc.Mon_Cliente as Mon_Cliente, 
	Umo.Mon_Versao as Mon_Versao,
	Inc.Mon_Aplicacao as Mon_Aplicacao,
	UMo.Mon_Apl_Integ_Versao as Integ_Versao,
	Inc.Inc_Dat_Inicio as Inc_Dat_Inicio,
	case 
		when Umo.Mon_Dat_Posicao < UMo.Mon_Data
		then datediff(minute, Umo.Mon_Dat_Posicao, UMo.Mon_Data)
		else 0 
	end Atraso,
	isnull(UMo.Mon_Xml_Pendente,0) as Mon_Xml_Pendente,
	Mon_Anterior.Atraso as Atraso_Anterior,
  	Mon_Anterior.Mon_Xml_Pendente as XML_Pendente_Anterior,	  
	(datediff(minute, Umo.Mon_Dat_Posicao, UMo.Mon_Data) - Mon_Anterior.Atraso)/NULLIF(datediff(minute, Mon_Anterior.Mon_Data, Umo.Mon_Data), 0) as Diferenca_Tempo_Minuto,
	(isnull(UMo.Mon_Xml_Pendente,0) - Mon_Anterior.Mon_Xml_Pendente)/NULLIF(datediff(minute, Mon_Anterior.Mon_Data, Umo.Mon_Data), 0) as Diferenca_XML_Minuto,
	coalesce(UMo.Mon_Dat_Pacote, UMo.Mon_Data, Inc.Inc_Dat_Inicio) as Ultimo_Sinal_Vida,
	Inc.Inc_Codigo as Inc_Codigo,
	Inc.Inc_Ticket as Ticket,
	Inc.Inc_Fixado as Fixado
from ATSMonitor.dbo.Incidente Inc (nolock)
left join ATSMonitor.dbo.Ultimo_Monitoramento UMo (nolock)
	on UMo.Mon_Cliente = Inc.Mon_Cliente and UMo.Mon_Aplicacao = Inc.Mon_Aplicacao
outer apply (select top 1 
				isnull(Mon_Xml_Pendente,0) as Mon_Xml_Pendente,
				case 
					when Mon_Dat_Posicao < Mon_Data
					then datediff(minute, Mon_Dat_Posicao, Mon_Data)
					else 0 
				end Atraso,				
				Mon_Data
			 from ATSMonitor.dbo.Monitor
			 where Mon_Codigo = UMo.Mon_Codigo_Anterior
			) Mon_Anterior
where Inc_Dat_Fim is null
order by Inc_Dat_Inicio`
