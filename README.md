# Sistema de Gerenciamento para Barbearia

Aplicação Laravel para gerenciar clientes, barbeiros, serviços e agendamentos.

## Requisitos

- PHP 8.4.1 ou superior, com as extensões exigidas pelo Laravel e `pdo_sqlite`
- Composer
- Node.js e npm
- Git

## Instalação no Windows

Clone o repositório e entre na pasta:

```powershell
git clone https://github.com/Henrique-Alves-SS/Projeto_Barbearia.git
cd Projeto_Barbearia
```

Instale as dependências, prepare o banco SQLite, gere a chave da aplicação e compile os arquivos:

```powershell
composer run setup
```

Inicie o servidor Laravel, a fila e o Vite:

```powershell
composer run dev
```

Abra `http://127.0.0.1:8000` no navegador e crie uma conta para acessar o painel.

O comando `setup` cria o arquivo SQLite local, executa as migrações e instala as dependências do frontend. O banco e o arquivo `.env` são locais e não são enviados ao Git.
