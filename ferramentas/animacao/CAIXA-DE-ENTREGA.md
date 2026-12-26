# 📦 Caixa de entrega de arquivos grandes (nuvem ⇄ PC de casa)
> 🗄️ **APOSENTADA (não usar).** Desde 18/12/2026, MP4 **nunca** passa pelo repositório nem pelo Drive: vai por cartão de arquivo no chat e o professor leva à 🏭 Produção (`docs/MAPA-DAS-CONVERSAS.md`, regras 11 a 14). O texto abaixo é só registro.

Criada em 16/12/2026 a pedido do professor. A conversa da **nuvem** (roteiro, crivo, montagem e conferência) não enxerga o computador de casa, e a conversa do **PC de casa** (sobe no YouTube e cuida do Downloads) não enxerga a nuvem. Elas trocam arquivos grandes pelo **ramo `entregas-videos`** deste repositório, que **nunca** entra na `main`.

Testado em 16/12/2026: arquivo de 30 MB subiu em 5 s e baixou inteiro. O conector do Google Drive não serve (aceita só até ~7 MB), e o artefato do Claude não deixa baixar arquivo.

## Como funciona
> **Voz nunca vai para a caixa nem para o repositório (público). Decisão do professor, 18/12/2026.** A nuvem baixa a voz direto da pasta “Áudios do Chilito” do Drive pelo conector do Google Drive (`download_file_content` salva o MP3 inteiro num arquivo; testado em 18/12 com o 7º M3: 3,96 MB, 4 min 07 s).

| Pasta no ramo | Quem põe | Quem tira | O quê |
|---|---|---|---|
| `videos/` | nuvem | PC de casa | MP4 pronto para ver (`VER dd-mm - …`) ou subir (`SUBIR dd-mm - …`) |
| `ENTREGAS.md` | quem pôs | — | uma linha por arquivo: o que é, destino, título e playlist do YouTube |

**Depois de usar, esvazia.** Quem tirou o último arquivo deixa o ramo só com o `LEIA-ME.txt` (comando abaixo). Assim não fica vídeo guardado à toa.
⚠️ O repositório é público: o arquivo fica baixável enquanto estiver na caixa (horas). Só vai para a caixa o que já vai para o YouTube ou para o portal (nada com nome de aluno; nunca gabarito).
Limite: 95 MB por arquivo (o GitHub recusa acima de 100 MB). Vídeo maior: `ffmpeg -i entrada.mp4 -c:v libx264 -crf 24 -preset slow -c:a copy saida.mp4`.

## Comandos (de uma pasta temporária, fora do clone do portal)
```bash
# pegar o que está na caixa
git clone --depth 1 --branch entregas-videos https://github.com/1998welllaignier/portal-da-informatica caixa
# pôr um arquivo (dentro de caixa/)
cp <arquivo> videos/   # ou vozes/
# anotar no ENTREGAS.md, depois:
git add -A && git commit -m "Caixa: <o que é>" && git push origin entregas-videos
# esvaziar (deixar só o LEIA-ME.txt, sem histórico)
git checkout --orphan vazio && git rm -rqf . && echo "Caixa de entrega de vídeos: vazia." > LEIA-ME.txt \
 && git add LEIA-ME.txt && git commit -m "Caixa vazia" && git push -f origin vazio:entregas-videos
```
Sempre deixe recado em `docs/RECADOS.md` quando puser ou tirar algo da caixa.
