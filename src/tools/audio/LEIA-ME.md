# Vozes do app (pedido dela em 29/12/2026: as do aparelho eram «robotizadas, sem emoção»)

- **Onde ficam:** `audio/<idioma>/<chave>.mp3` (12.976 arquivos, 78 MB) e `audio/<idioma>.txt` (lista das chaves). A chave sai do texto (`audioKey`, `src/audio.js`).
- **Como toca:** `speak(texto)` procura o MP3; sem ele, sem internet ou nos livros inteiros, entra a voz do aparelho (`deviceSpeak`, `p3.js`). `spoken()` tira explicações em português entre parênteses antes de falar.
- **Vozes escolhidas por ela, ouvindo:** francês A (palavras e falas dela) e D (frases e a outra pessoa); inglês A e C; alemão A e D; italiano: homem F nas frases e na outra pessoa, mulher «voz 3» nas falas dela, e a voz de referência da F nas palavras. A=Supertonic F2, C=M1, D=M2; F=Chatterbox com referência M1 (`ref_it.wav`); voz 3=Chatterbox com referência Kokoro Sara (`ref_it_fem.wav`).
- **Nunca mudar a velocidade do áudio:** ela achou «lenta demais», «esquisito». Mudança no áudio só com o ok dela.
- **Texto novo ou mudado no app:** a chave muda e a frase volta para a voz do aparelho até gerar o MP3. Passos, em `src/`:
  1. `python3 build.py` e `python3 -I tools/audio/textos.py tools/audio/textos.json`
  2. `gerar.py` (fr, en, de e palavras do it) e `gerar_it.py` (frases do it; as falas dela, com voz `p` no `textos.json`, pedem `REF=ref_it_fem.wav` e um arquivo só com essas chaves); os dois pulam o que já existe
  3. `conferir.py` (Whisper transcreve e compara o som); refaça as notas baixas; se continuar ruim, apague o MP3
  4. só no italiano (Chatterbox): `sobra.py` acha o murmúrio que ele às vezes deixa depois da última palavra (282 de 1.185 frases) e `corta.py` corta; foi reclamação dela
  5. `python3 -I tools/audio/indice.py` e o teste `tests/t68.py`
- **Mandarim:** outro caminho, em `tools/zh/` (gravações de pessoas nas palavras, Kokoro nas frases). `textos.py` e `gerar.py` não cuidam dele.
- **Se trocar um MP3 que já foi publicado,** suba `AUDCACHE` em `sw.js`; senão o app instalado fica com o antigo.
- **Licenças (conferidas em 29/12/2026):** Supertonic 3 OpenRAIL-M (exige avisar que a voz é de computador: está em Ajustes); Chatterbox MIT (marca d'água inaudível); Kokoro Apache 2.0 (só a referência).
- **Sem MP3 de propósito** (saíram pouco claras, fala o aparelho): fr «un», «tasse»; en «vain», «mere»; de «dort», «satt»; it «gli».
- **Limite:** ninguém ouviu os 13 mil áudios. A conferência diz só que a fala é entendida, não que a pronúncia é perfeita.
