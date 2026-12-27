# Gólvideók – munkamenet

Minden saját gólunkhoz egy 15 mp-es klip készül az mjsz.tv felvételéből
(kb. 10 mp a gól előtt, 5 mp utána). A klip a meccs ablakában és a játékosok
kártyáján jelenik meg.

## Hol vannak a videók?

| Hol | Mi |
|---|---|
| `~/Movies/IceUnicorns-golok/<meccs>/` | Az eredeti klipek, meccsenként egy mappában |
| `videok/` a repóban | Symlink az előző mappára; a git nem követi, a helyi szerver ebből játszik |
| Cloudflare R2, `iceunicorns-2026-2027-season-golok` bucket | Az élő oldal innen játszik (`VIDEO_KULSO` a `statisztika.js`-ben) |
| `statisztika.js`: `MECCS_VIDEOK`, `KLIPPEK` | Melyik gólhoz melyik klip tartozik |

Elnevezés:

- mappa: `<dátum>_<Ellenfél>_<mi>-<ők>`, pl. `2026-12-19_Korongozoo-VALOR_6-3`
- fájl: `<sorszám>-<játékos ékezet nélkül>-<pp-mm>.mp4`, pl. `03-Vajda-Krisztian-36-14.mp4`

A fájlnevet az oldal a `KLIPPEK` soraiból számolja ki, ezért a sorszámnak, a
névnek (a `KLIPPEK`-ben használt becenév) és a játékidőnek pontosan egyeznie kell.

## Lépések egy új meccsnél

### 1. Adatok és a meccs azonosítója

1. `git pull` – a jegyzőkönyv automatikusan bekerül a `bajnoksag-adatok.js`-be.
   Innen jön a gólszerző és a játékidő (`events`, `kind: "gol"`, `us: true`).
2. Az mjsz.tv keresőjében: „Ice Unicorns”, majd a meccs. Az azonosító az URL vége:
   `https://www.mjsz.tv/hu/game/<ID>`. Nem minden meccsről van felvétel.
3. Az „Idővonal” panelen egy gólra kattintva a lejátszó odaugrik; ez a
   másodperc a keresés kiindulópontja, **nem a gól pontos ideje**.

### 2. A gól körüli részlet letöltése

A felvétel kis darabokból áll. A böngésző hálózati naplójában látszik, melyik
formátumról van szó:

| Formátum | Cím | Darab |
|---|---|---|
| Új (2026. december) | `https://lasbroadcastsprod-standard.b-cdn.net/broadcasts/<ID>/pgm/` + `init.mp4`, `index<N>.m4s` | 2 mp |
| Régi (október–november) | `https://lasvideoblobs<B>prod-standard.b-cdn.net/vods/blobs<B>/<ID>/<N>.ts` (B = 0, 1 vagy 2) | 6 mp |

Új formátumnál, `T` = az idővonal másodperce:

```bash
ID=6b14ef6f773df64e08b4c2a5; T=2935
B=https://lasbroadcastsprod-standard.b-cdn.net/broadcasts/$ID/pgm
A=$(( (T-130)/2 )); Z=$(( (T+50)/2 ))
curl -sf -o init.mp4 $B/init.mp4
seq $A $Z | xargs -P 8 -I{} curl -sf --retry 3 -o {}.m4s $B/index{}.m4s
{ cat init.mp4; for i in $(seq $A $Z); do cat $i.m4s; done; } > nyers.mp4
ffmpeg -nostdin -y -i nyers.mp4 -vf setpts=PTS-STARTPTS \
  -af asetpts=PTS-STARTPTS,aresample=async=1 \
  -c:v libx264 -preset veryfast -crf 18 -g 25 -c:a aac -b:a 160k ablak.mp4
```

Az `ablak.mp4` 0. másodperce a felvétel `A*2`. másodperce. Régi formátumnál a
`.ts` darabokat az ffmpeg `-f concat` módjával kell összefűzni.

### 3. A gól pillanatának megkeresése

```bash
ffmpeg -nostdin -y -i ablak.mp4 -vf "fps=1/2,scale=300:-1,tile=8x12" -frames:v 1 attekinto.png
```

- A gól jele: kapu előtti jelenet, felemelt karok, összeölelkezés, a bíró a
  kapura mutat, majd középkezdés.
- **Az eredményjelző nem mérvadó**: gyakran 40–90 mp-cel a gól után vált.
- **Az idővonal sem pontos**: hol a gól elé, hol utána ugrik (a VALOR-meccsen
  4–14 mp-cel utána). Ha a gól nincs az ablakban, korábbról kell tölteni.

### 4. Vágás

`G` = a gól másodperce az `ablak.mp4`-ben, `-ss` értéke `G-10`:

```bash
ffmpeg -nostdin -y -ss 111 -i ablak.mp4 -t 15 -c:v libx264 -crf 21 \
  -c:a aac -b:a 160k -movflags +faststart 01-Pottomke-20-36.mp4
```

### 5. Ellenőrzés – minden klipnél

A kész klipből is készüljön képkockasor, és látszódjon rajta a gól **és** az
ünneplés. Ha nem, vissza a 3. ponthoz.

```bash
ffmpeg -nostdin -y -i 01-Pottomke-20-36.mp4 -vf "fps=2,scale=384:-1,tile=6x5" -frames:v 1 ellenorzes.png
```

### 6. Bekötés a `statisztika.js`-be

- `MECCS_VIDEOK`: `"<dátum>|<ob4c vagy ob4d>": { mjsz: "<ID>", mappa: "<mappa>" }`
- `KLIPPEK`: egy `meccsKlippek(...)` blokk, gólonként egy sor:
  `["Becenév", "pp:mm", <mp>]`. A `<mp>` a felvétel azon másodperce, ahonnan az
  mjsz.tv-link induljon: a gól előtt kb. 10 mp.

Utána `npm run ellenorzes`, majd `npm run szerver`, és a helyi oldalon próbáld ki.

### 7. Feltöltés és élesítés

```bash
npm run videok -- --proba
```

```bash
npm run videok
```

Az első csak kiírja, mi menne fel. Előbb a videók menjenek fel, utána a
`statisztika.js`, különben az élő oldalon hibás a lejátszás. Az rclone egyszeri
beállítása a `scripts/videok-feltoltese.mjs` elején van leírva.

## Jogok

A klipek az MJSZ közvetítéséből származnak; a nyilvános feltöltéshez kérjetek
engedélyt az MJSZ-től.
