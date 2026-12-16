# ☁️ Configurar o Google Drive para a 💾 cópia automática (fazer UMA vez, com o professor)

> Criado em 15/12/2026. Quem faz: o professor, no computador dele, com a conta Google dona do Firebase do portal
> (projeto `portal-da-informatica`), com o Claude guiando. Leva uns 10 minutos. Os nomes dos menus do Google mudam
> de vez em quando: se algum não bater, procure pelo nome parecido.

## O que vamos fazer e por quê
O painel salva a cópia direto numa pasta do Drive e apaga as antigas sozinho. Para isso, o Google precisa saber que
o portal pode **criar e apagar só os arquivos que ele mesmo criou** no Drive (permissão `drive.file`). O resto do
Drive fica fora do alcance do portal.

## Passo a passo
1. Abra **https://console.cloud.google.com** com a conta do portal e, no topo, escolha o projeto **portal-da-informatica**
   (é o mesmo projeto do Firebase).
2. **Ligar a API do Drive:** menu ☰ › *APIs e serviços* › *Biblioteca* › procure **Google Drive API** › **Ativar**.
3. **Tela de permissão (OAuth):** menu ☰ › *Google Auth Platform* (ou *Tela de consentimento OAuth*).
   - Se pedir o tipo, escolha **Externo** (conta Gmail).
   - Em *Acesso a dados* (ou *Escopos*), **adicione o escopo** `.../auth/drive.file`
     (“Ver, editar, criar e excluir apenas os arquivos específicos do Google Drive que você usa com este app”).
   - Em *Público-alvo* (ou *Usuários de teste*), **adicione o e-mail do professor** como usuário de teste.
4. **Criar o ID do cliente:** menu ☰ › *APIs e serviços* › *Credenciais* › **Criar credenciais** › **ID do cliente OAuth**.
   - Tipo: **Aplicativo da Web**. Nome: `Portal - cópia no Drive`.
   - *Origens JavaScript autorizadas*: `https://portal.professorwell.com.br`
   - Salvar e **copiar o ID do cliente** (termina em `.apps.googleusercontent.com`).
5. **Mandar o ID do cliente para o Claude.** Ele é **público** (como a chave do Firebase em `js/nuvem.js`), não é senha:
   pode colar na conversa. O Claude coloca em `CLIENTE_GOOGLE`, no `js/copia.js`, e publica.
   - **Nunca** mande a "chave secreta do cliente" (client secret): ela não é usada aqui.
6. **Primeiro uso:** ⚙️ Configurar › 📅 Ano letivo › 💾 › **☁️ Salvar no Drive agora**. O Google pergunta se o portal pode
   usar o Drive: escolha a conta do portal e **Permitir**. Pode aparecer o aviso "O Google não verificou este app":
   é normal para app em teste; toque em *Avançado* › *Acessar*. Depois disso, a 🤖 cópia automática passa a funcionar.

## Se algo der errado
- "o navegador bloqueou a janela do Google": libere as janelas (pop-ups) para `portal.professorwell.com.br`.
- "Google Drive respondeu 403": a API do Drive não foi ativada (passo 2) ou o escopo não foi adicionado (passo 3).
- "redirect_uri_mismatch" / "origin": confira a origem do passo 4 (sem barra no fim).
