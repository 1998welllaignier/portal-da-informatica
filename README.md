# 💻 Portal da Informática — Professor Welington Laignier

Apostilas digitais interativas de Informática da **EMEF Juscelino Kubitschek (Escola JK)**, em Curionópolis/PA.
Do 6º ao 9º ano, com os quatro bimestres de 2027. O 5º ano entra pelos 🎒 Agregados.

**No ar:** https://professorwell.com.br (GitHub Pages, a partir da branch `main`)

## Como funciona
- **Aluno:** escolhe a série e a turma e digita o **código de 4 números**. O que ele faz vai sozinho para o painel.
- **Professor:** `#/painel`, com a conta Google do professor. Abas: 🎤 Aula · 🏫 Turmas · 📒 Diário · 🗺️ Panorama · 📝 Prova · ⚙️ Configurar.
- **As tarefas só abrem quando o professor toca em ▶️ Iniciar a aula.** Os textos ficam sempre abertos.
- **Banco de dados:** Firebase (plano gratuito). As regras de segurança estão em `docs/firestore.rules`.
- **Nenhum nome de aluno fica neste repositório:** os cadastros ficam só no banco de dados.
- Sem internet, o portal ainda abre no computador que já o abriu antes.

## Onde fica cada coisa
| Pasta | O que tem |
|---|---|
| `js/`, `css/`, `index.html`, `sw.js` | o portal |
| `dados/catalogo.js` | séries, turmas, bimestres e apostilas |
| `dados/conteudo/` | a leitura de cada apostila (gerada das `fontes/`) |
| `dados/atividades/` | as atividades interativas (modelo: `_MODELO-atividades.js`) |
| `fontes/` | o texto das apostilas |
| `ferramentas/` | geradores, testes (`ferramentas/aula-simulada/`) e desenhos |
| `docs/` | regras, planos, quadro das conversas e padrões |

**Vai mexer no projeto (pessoa ou IA)?** Leia antes o `AGENTS.md`.
