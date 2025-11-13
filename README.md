# Portal ATSMonitor

Sistema de monitoramento de incidentes, alertas e contadores para integração com rastreadores.

## 📋 Sobre o Projeto

O Portal ATSMonitor é uma aplicação web desenvolvida em Node.js com Express e EJS que permite:

- **Monitoramento de Incidentes**: Visualização e gestão de incidentes de integrações com rastreadores
- **Gerenciamento de Alertas**: Controle de alertas do sistema com funcionalidade de resolução
- **Visualização de Contadores**: Acompanhamento de contadores e suas tolerâncias
- **Integração com Jira**: Abertura automática de tickets no Jira Service Desk
- **Verificação de Status**: Checagem de disponibilidade de serviços externos

## 🚀 Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express** 4.16.4 - Framework web
- **EJS** 2.5.7 - Template engine
- **MSSQL** 4.2.3 - Driver para SQL Server
- **Bootstrap** 4.1.3 - Framework CSS
- **Moment.js** 2.22.2 - Manipulação de datas
- **Morgan** - Logger HTTP
- **ShellJS** - Execução de comandos shell

## 📁 Estrutura do Projeto

```
portal_atsmonitor/
├── bin/
│   └── www                      # Script de inicialização do servidor
├── public/
│   ├── javascripts/             # Scripts client-side
│   │   ├── sortingincidentes.js # Ordenação da tabela de incidentes
│   │   ├── sortingalertas.js    # Ordenação da tabela de alertas
│   │   └── sortingcontadores.js # Ordenação da tabela de contadores
│   └── stylesheets/             # Arquivos CSS (Bootstrap)
├── routes/
│   ├── index.js                 # Rotas principais da aplicação
│   └── users.js                 # Rotas de usuários
├── src/
│   └── models/
│       ├── db.js                # Configuração de conexão com banco de dados
│       ├── alertas.js           # Queries SQL para alertas
│       ├── contadores.js        # Queries SQL para contadores
│       └── incidentes.js        # Queries SQL para incidentes
├── views/
│   ├── index.ejs                # Página principal (Incidentes)
│   ├── alertas.ejs              # Página de alertas
│   ├── contadores.ejs           # Página de contadores
│   └── error.ejs                # Página de erro
├── app.js                       # Configuração principal da aplicação
└── package.json                 # Dependências e scripts
```

## 🔧 Pré-requisitos

- Node.js (versão 8.x ou superior)
- NPM (vem com Node.js)
- Acesso ao banco de dados SQL Server (ATSMonitor)
- Rede com acesso aos servidores configurados

## ⚙️ Instalação

1. Clone o repositório:
```bash
git clone https://github.com/JeffersonDallalibera/NewMonitor.git
cd portal_atsmonitor
```

2. Instale as dependências:
```bash
npm install
```

3. Configure a conexão com o banco de dados:
   - Edite o arquivo `src/models/db.js` com as credenciais apropriadas

4. Inicie a aplicação:
```bash
npm start
```

5. Acesse no navegador:
```
http://localhost:3000
```

## 📖 Funcionalidades

### Página Principal - Incidentes
- Lista todos os incidentes ativos
- Exibe informações detalhadas: cliente, versão, aplicação, atraso, XMLs pendentes
- Mostra tendências de normalização/agravamento
- Permite fixar/desafixar incidentes
- Integração com Jira para abertura de tickets
- Verificação de status do servidor OnlineCargo
- Auto-refresh a cada 60 segundos

### Página de Alertas
- Visualização de alertas não finalizados
- Informações de cliente, versão, método e descrição
- Modal para resolução de alertas com registro de usuário e solução
- Ordenação customizável de colunas
- Auto-refresh a cada 60 segundos

### Página de Contadores
- Listagem de contadores com tolerância zero
- Exibição de valores e último sinal de vida
- Ordenação por cliente, versão, aplicação, etc.
- Auto-refresh a cada 60 segundos

## 🗄️ Banco de Dados

O sistema utiliza SQL Server com as seguintes tabelas principais:

- `Incidente` - Registro de incidentes de monitoramento
- `Alerta` - Alertas do sistema
- `Ultimo_Monitoramento` - Último status de monitoramento
- `Monitor` - Histórico de monitoramento
- `MonitorConfiguracao` - Configurações de tolerância

## 🔗 Integrações

### Jira Service Desk
- Abertura automática de tickets
- Projeto: ATSLOG
- Tipo de issue: "Atendimento ATSMonitor"
- Labels automáticas por aplicação

### Verificação de Serviços
- Status de conectividade do Sigaweb Cargolift
- Verificação via netcat (porta 443)

## 🎨 Interface

- Design responsivo com Bootstrap 4
- Ícones Font Awesome 4.1
- Tabelas ordenáveis (click nos headers)
- Indicadores visuais com cores:
  - 🟢 Verde: Sistema normalizado
  - 🔵 Azul: Variação menor que 1 minuto
  - 🔴 Vermelho: Sistema atrasando/acumulando

## 📝 Scripts Disponíveis

```bash
npm start     # Inicia o servidor em modo produção
```

## 🌐 Rotas Disponíveis

- `GET /` - Página principal (Incidentes)
- `GET /alertas` - Página de alertas
- `GET /contadores` - Página de contadores
- `POST /abrirchamado` - Abre ticket no Jira
- `POST /fixarincidente` - Fixa/desafixa um incidente
- `POST /finalizaralerta` - Finaliza um alerta com resolução

## 🔐 Segurança

⚠️ **Nota de Segurança**: Este projeto contém credenciais hardcoded que devem ser movidas para variáveis de ambiente em produção.

## 📄 Licença

Este projeto é de propriedade da ATS Logística.

## 👥 Equipe

Desenvolvido pela equipe de TI da ATS Logística.

## 📞 Suporte

Para dúvidas ou suporte, consulte a documentação interna:
- [Confluence - ATSMonitor](http://192.168.1.60:8090/pages/viewpage.action?spaceKey=ATSLOG&title=ATSMonitor)
- [Confluence - Alertas](http://192.168.1.60:8090/display/ATSLOG/Alertas+ATSMonitor)
- [Confluence - Contadores](http://192.168.1.60:8090/display/ATSLOG/Contadores+ATSMonitor)

---

**Versão**: 0.0.0  
**Última atualização**: Novembro 2025
