// ===== Ice Unicorns – bajnoksági adatok (GENERÁLT FÁJL) =====
//
// EZT A FÁJLT NE SZERKESZD KÉZZEL – minden futásnál felülíródik.
// A scripts/bajnoksag-frissites.mjs állítja elő az MJSZ nyilvános
// bajnoksági API-jából, a .github/workflows/bajnoksag-frissites.yml
// pedig időzítve lefuttatja, és commitolja, ha változott valami.
//
// Szezon: 2026-2027
// Utolsó frissítés: 2026-12-28T00:47:09.356Z
//
// A LEAGUES mezőinek jelentését a bajnoksag.js, a GAME_STATS-ét a
// statisztika.js tetején lévő leírás mondja el.

window.LEAGUES = {
  "ob4d": {
    "label": "OB4D",
    "season": "2026-2027",
    "championshipId": 4191,
    "ourGroup": "B",
    "matches": [
      {
        "id": 88464,
        "date": "2026-10-03",
        "time": "18:50",
        "opponent": "Tatabányai Polipok",
        "home": true,
        "venue": "Ifj. Ocskay Gábor Jégcsarnok, C pálya",
        "logo": "assets/csapatok/tatabanyai-polipok.png",
        "us": 3,
        "them": 7
      },
      {
        "id": 88942,
        "date": "2026-11-07",
        "time": "21:05",
        "opponent": "DJK SE",
        "home": false,
        "venue": "Debrecen, Centerpálya",
        "us": 3,
        "them": 4,
        "ot": true,
        "logo": "assets/csapatok/djk-se.png"
      },
      {
        "id": 88478,
        "date": "2026-11-22",
        "time": "15:15",
        "opponent": "ESMTK Jégpárducok B",
        "home": false,
        "venue": "Pesterzsébet Jégcsarnok",
        "logo": "assets/csapatok/esmtk-jegparducok-b.png",
        "us": 3,
        "them": 6
      },
      {
        "id": 88486,
        "date": "2026-12-19",
        "time": "19:20",
        "opponent": "Korongozoo VALOR",
        "home": true,
        "venue": "Ifj. Ocskay Gábor Jégcsarnok, C pálya",
        "logo": "assets/csapatok/korongozoo-valor.png",
        "us": 6,
        "them": 3
      },
      {
        "id": 88488,
        "date": "2027-01-17",
        "opponent": "Ligeti Jégkásák B",
        "home": false,
        "venue": "FTC Sátras Jégpálya",
        "logo": "assets/csapatok/ligeti-jegkasak-b.png",
        "us": null,
        "them": null
      },
      {
        "id": 88491,
        "date": "2027-01-31",
        "opponent": "Lizards",
        "home": true,
        "venue": "Ifj. Ocskay Gábor Jégcsarnok, C pálya",
        "logo": "assets/csapatok/lizards.png",
        "us": null,
        "them": null
      },
      {
        "id": 88495,
        "date": "2027-02-07",
        "opponent": "Óbudai Gepárd D",
        "home": false,
        "venue": "Óbudai Jégcsarnok - Nagypálya",
        "logo": "assets/csapatok/obudai-gepard-d.png",
        "us": null,
        "them": null
      }
    ],
    "groups": [
      {
        "name": "A csoport",
        "group": "A",
        "standings": [
          {
            "team": "Ligeti Jégkásák A",
            "gp": 4,
            "w": 4,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 0,
            "gf": 40,
            "ga": 5,
            "pts": 12,
            "logo": "assets/csapatok/ligeti-jegkasak-a.png"
          },
          {
            "team": "HKB Flashes II",
            "gp": 5,
            "w": 4,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 1,
            "gf": 32,
            "ga": 19,
            "pts": 12,
            "logo": "assets/csapatok/hkb-flashes-ii.png"
          },
          {
            "team": "Angels",
            "gp": 5,
            "w": 3,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 2,
            "gf": 17,
            "ga": 19,
            "pts": 9,
            "logo": "assets/csapatok/angels.png"
          },
          {
            "team": "VIP Blazing Blades",
            "gp": 4,
            "w": 3,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 1,
            "gf": 13,
            "ga": 8,
            "pts": 9,
            "logo": "assets/csapatok/vip-blazing-blades.png"
          },
          {
            "team": "Alba Trashers Jégkorong Klub",
            "gp": 5,
            "w": 2,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 3,
            "gf": 21,
            "ga": 18,
            "pts": 6,
            "logo": "assets/csapatok/alba-trashers-jegkorong-klub.png"
          },
          {
            "team": "ESMTK Jégkockák",
            "gp": 5,
            "w": 2,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 3,
            "gf": 24,
            "ga": 30,
            "pts": 6,
            "logo": "assets/csapatok/esmtk-jegkockak.png"
          },
          {
            "team": "Vénfarkasok",
            "gp": 5,
            "w": 1,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 4,
            "gf": 24,
            "ga": 32,
            "pts": 3,
            "logo": "assets/csapatok/venfarkasok.png"
          },
          {
            "team": "DVTK Jegesmedvék",
            "gp": 5,
            "w": 0,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 5,
            "gf": 12,
            "ga": 52,
            "pts": 0,
            "logo": "assets/csapatok/dvtk-jegesmedvek.png"
          }
        ]
      },
      {
        "name": "B csoport",
        "group": "B",
        "standings": [
          {
            "team": "ESMTK Jégpárducok B",
            "gp": 4,
            "w": 4,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 0,
            "gf": 41,
            "ga": 5,
            "pts": 12,
            "logo": "assets/csapatok/esmtk-jegparducok-b.png"
          },
          {
            "team": "Tatabányai Polipok",
            "gp": 4,
            "w": 3,
            "otw": 0,
            "sow": 1,
            "otl": 0,
            "sol": 0,
            "v": 0,
            "gf": 29,
            "ga": 11,
            "pts": 11,
            "logo": "assets/csapatok/tatabanyai-polipok.png"
          },
          {
            "team": "Lizards",
            "gp": 4,
            "w": 3,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 1,
            "v": 0,
            "gf": 34,
            "ga": 14,
            "pts": 10,
            "logo": "assets/csapatok/lizards.png"
          },
          {
            "team": "DJK SE",
            "gp": 5,
            "w": 2,
            "otw": 0,
            "sow": 1,
            "otl": 0,
            "sol": 0,
            "v": 2,
            "gf": 25,
            "ga": 16,
            "pts": 8,
            "logo": "assets/csapatok/djk-se.png"
          },
          {
            "team": "Ice Unicorns",
            "gp": 4,
            "w": 1,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 1,
            "v": 2,
            "gf": 15,
            "ga": 20,
            "pts": 4,
            "logo": "assets/logo/logo.jpg",
            "us": true
          },
          {
            "team": "Ligeti Jégkásák B",
            "gp": 5,
            "w": 1,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 4,
            "gf": 15,
            "ga": 33,
            "pts": 3,
            "logo": "assets/csapatok/ligeti-jegkasak-b.png"
          },
          {
            "team": "Korongozoo VALOR",
            "gp": 5,
            "w": 1,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 4,
            "gf": 13,
            "ga": 40,
            "pts": 3,
            "logo": "assets/csapatok/korongozoo-valor.png"
          },
          {
            "team": "Óbudai Gepárd D",
            "gp": 3,
            "w": 0,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 3,
            "gf": 4,
            "ga": 37,
            "pts": 0,
            "logo": "assets/csapatok/obudai-gepard-d.png"
          }
        ]
      }
    ],
    "teams": {
      "VIP Blazing Blades": {
        "logo": "assets/csapatok/vip-blazing-blades.png",
        "group": "A"
      },
      "Angels": {
        "logo": "assets/csapatok/angels.png",
        "group": "A"
      },
      "Ice Unicorns": {
        "logo": "assets/logo/logo.jpg",
        "group": "B"
      },
      "Tatabányai Polipok": {
        "logo": "assets/csapatok/tatabanyai-polipok.png",
        "group": "B"
      },
      "DVTK Jegesmedvék": {
        "logo": "assets/csapatok/dvtk-jegesmedvek.png",
        "group": "A"
      },
      "HKB Flashes II": {
        "logo": "assets/csapatok/hkb-flashes-ii.png",
        "group": "A"
      },
      "Vénfarkasok": {
        "logo": "assets/csapatok/venfarkasok.png",
        "group": "A"
      },
      "ESMTK Jégkockák": {
        "logo": "assets/csapatok/esmtk-jegkockak.png",
        "group": "A"
      },
      "Óbudai Gepárd D": {
        "logo": "assets/csapatok/obudai-gepard-d.png",
        "group": "B"
      },
      "Korongozoo VALOR": {
        "logo": "assets/csapatok/korongozoo-valor.png",
        "group": "B"
      },
      "Ligeti Jégkásák A": {
        "logo": "assets/csapatok/ligeti-jegkasak-a.png",
        "group": "A"
      },
      "Alba Trashers Jégkorong Klub": {
        "logo": "assets/csapatok/alba-trashers-jegkorong-klub.png",
        "group": "A"
      },
      "Ligeti Jégkásák B": {
        "logo": "assets/csapatok/ligeti-jegkasak-b.png",
        "group": "B"
      },
      "Lizards": {
        "logo": "assets/csapatok/lizards.png",
        "group": "B"
      },
      "ESMTK Jégpárducok B": {
        "logo": "assets/csapatok/esmtk-jegparducok-b.png",
        "group": "B"
      },
      "DJK SE": {
        "logo": "assets/csapatok/djk-se.png",
        "group": "B"
      }
    },
    "games": [
      {
        "date": "2026-10-03",
        "group": "A",
        "time": "15:45",
        "home": "VIP Blazing Blades",
        "away": "Angels",
        "hs": 3,
        "as": 4
      },
      {
        "date": "2026-10-03",
        "group": "B",
        "time": "18:50",
        "home": "Ice Unicorns",
        "away": "Tatabányai Polipok",
        "hs": 3,
        "as": 7
      },
      {
        "date": "2026-10-04",
        "group": "A",
        "time": "11:30",
        "home": "DVTK Jegesmedvék",
        "away": "HKB Flashes II",
        "hs": 5,
        "as": 12
      },
      {
        "date": "2026-10-04",
        "group": "A",
        "time": "16:45",
        "home": "Vénfarkasok",
        "away": "ESMTK Jégkockák",
        "hs": 7,
        "as": 9
      },
      {
        "date": "2026-10-04",
        "group": "B",
        "time": "17:45",
        "home": "Óbudai Gepárd D",
        "away": "Korongozoo VALOR",
        "hs": 1,
        "as": 7
      },
      {
        "date": "2026-10-07",
        "group": "A",
        "time": "20:30",
        "home": "Ligeti Jégkásák A",
        "away": "Alba Trashers Jégkorong Klub",
        "hs": 6,
        "as": 4
      },
      {
        "date": "2026-10-10",
        "group": "B",
        "time": "17:00",
        "home": "Korongozoo VALOR",
        "away": "Tatabányai Polipok"
      },
      {
        "date": "2026-10-11",
        "group": "B",
        "time": "15:45",
        "home": "Ligeti Jégkásák B",
        "away": "Lizards",
        "hs": 3,
        "as": 5
      },
      {
        "date": "2026-10-16",
        "group": "A",
        "time": "19:00",
        "home": "DVTK Jegesmedvék",
        "away": "Ligeti Jégkásák A",
        "hs": 0,
        "as": 16
      },
      {
        "date": "2026-10-17",
        "group": "B",
        "time": "14:45",
        "home": "Korongozoo VALOR",
        "away": "Tatabányai Polipok",
        "hs": 1,
        "as": 10
      },
      {
        "date": "2026-10-17",
        "group": "A",
        "time": "17:45",
        "home": "ESMTK Jégkockák",
        "away": "HKB Flashes II",
        "hs": 4,
        "as": 6
      },
      {
        "date": "2026-10-18",
        "group": "B",
        "time": "14:00",
        "home": "Óbudai Gepárd D",
        "away": "Ligeti Jégkásák B",
        "hs": 1,
        "as": 10
      },
      {
        "date": "2026-10-18",
        "group": "B",
        "time": "17:15",
        "home": "ESMTK Jégpárducok B",
        "away": "DJK SE",
        "hs": 8,
        "as": 1
      },
      {
        "date": "2026-10-18",
        "group": "A",
        "time": "18:20",
        "home": "Alba Trashers Jégkorong Klub",
        "away": "VIP Blazing Blades",
        "hs": 1,
        "as": 2
      },
      {
        "date": "2026-10-18",
        "group": "A",
        "time": "18:30",
        "home": "Angels",
        "away": "Vénfarkasok",
        "hs": 8,
        "as": 2
      },
      {
        "date": "2026-11-07",
        "group": "B",
        "time": "12:25",
        "home": "Ligeti Jégkásák B",
        "away": "Tatabányai Polipok",
        "hs": 1,
        "as": 5
      },
      {
        "date": "2026-11-07",
        "group": "A",
        "time": "15:00",
        "home": "Ligeti Jégkásák A",
        "away": "ESMTK Jégkockák",
        "hs": 11,
        "as": 1
      },
      {
        "date": "2026-11-07",
        "group": "A",
        "time": "15:45",
        "home": "VIP Blazing Blades",
        "away": "DVTK Jegesmedvék",
        "hs": 5,
        "as": 1
      },
      {
        "date": "2026-11-07",
        "group": "B",
        "time": "21:05",
        "home": "DJK SE",
        "away": "Ice Unicorns",
        "hs": 4,
        "as": 3,
        "ot": true
      },
      {
        "date": "2026-11-08",
        "group": "A",
        "time": "17:45",
        "home": "Vénfarkasok",
        "away": "Alba Trashers Jégkorong Klub",
        "hs": 3,
        "as": 6
      },
      {
        "date": "2026-11-08",
        "group": "B",
        "time": "18:45",
        "home": "Lizards",
        "away": "Óbudai Gepárd D",
        "hs": 20,
        "as": 2
      },
      {
        "date": "2026-11-08",
        "group": "A",
        "time": "20:05",
        "home": "HKB Flashes II",
        "away": "Angels",
        "hs": 5,
        "as": 1
      },
      {
        "date": "2026-11-14",
        "group": "B",
        "time": "20:50",
        "home": "Tatabányai Polipok",
        "away": "Lizards",
        "hs": 7,
        "as": 6,
        "ot": true
      },
      {
        "date": "2026-11-20",
        "group": "A",
        "time": "20:30",
        "home": "Angels",
        "away": "Ligeti Jégkásák A",
        "hs": 0,
        "as": 7
      },
      {
        "date": "2026-11-21",
        "group": "A",
        "time": "19:20",
        "home": "Alba Trashers Jégkorong Klub",
        "away": "HKB Flashes II",
        "hs": 8,
        "as": 3
      },
      {
        "date": "2026-11-21",
        "group": "B",
        "time": "21:05",
        "home": "DJK SE",
        "away": "Korongozoo VALOR",
        "hs": 8,
        "as": 2
      },
      {
        "date": "2026-11-22",
        "group": "B",
        "time": "15:15",
        "home": "ESMTK Jégpárducok B",
        "away": "Ice Unicorns",
        "hs": 6,
        "as": 3
      },
      {
        "date": "2026-11-22",
        "group": "A",
        "time": "17:45",
        "home": "Vénfarkasok",
        "away": "DVTK Jegesmedvék",
        "hs": 11,
        "as": 3
      },
      {
        "date": "2026-12-05",
        "group": "A",
        "time": "19:45",
        "home": "ESMTK Jégkockák",
        "away": "DVTK Jegesmedvék",
        "hs": 8,
        "as": 3
      },
      {
        "date": "2026-12-05",
        "group": "B",
        "time": "20:15",
        "home": "Korongozoo VALOR",
        "away": "ESMTK Jégpárducok B",
        "hs": 0,
        "as": 15
      },
      {
        "date": "2026-12-05",
        "group": "A",
        "time": "20:50",
        "home": "Alba Trashers Jégkorong Klub",
        "away": "Angels",
        "hs": 2,
        "as": 4
      },
      {
        "date": "2026-12-06",
        "group": "A",
        "home": "Ligeti Jégkásák A",
        "away": "VIP Blazing Blades"
      },
      {
        "date": "2026-12-06",
        "group": "B",
        "home": "Tatabányai Polipok",
        "away": "Óbudai Gepárd D"
      },
      {
        "date": "2026-12-06",
        "group": "A",
        "time": "14:45",
        "home": "HKB Flashes II",
        "away": "Vénfarkasok",
        "hs": 6,
        "as": 1
      },
      {
        "date": "2026-12-06",
        "group": "B",
        "time": "16:45",
        "home": "Ligeti Jégkásák B",
        "away": "DJK SE",
        "hs": 0,
        "as": 10
      },
      {
        "date": "2026-12-18",
        "group": "B",
        "time": "20:55",
        "home": "DJK SE",
        "away": "Lizards",
        "hs": 2,
        "as": 3
      },
      {
        "date": "2026-12-19",
        "group": "B",
        "time": "19:20",
        "home": "Ice Unicorns",
        "away": "Korongozoo VALOR",
        "hs": 6,
        "as": 3
      },
      {
        "date": "2026-12-20",
        "group": "A",
        "time": "16:55",
        "home": "ESMTK Jégkockák",
        "away": "VIP Blazing Blades",
        "hs": 2,
        "as": 3
      },
      {
        "date": "2026-12-20",
        "group": "B",
        "time": "17:45",
        "home": "ESMTK Jégpárducok B",
        "away": "Ligeti Jégkásák B",
        "hs": 12,
        "as": 1
      },
      {
        "date": "2027-01-17",
        "group": "A",
        "home": "DVTK Jegesmedvék",
        "away": "Angels"
      },
      {
        "date": "2027-01-17",
        "group": "A",
        "home": "ESMTK Jégkockák",
        "away": "Alba Trashers Jégkorong Klub"
      },
      {
        "date": "2027-01-17",
        "group": "A",
        "home": "VIP Blazing Blades",
        "away": "HKB Flashes II"
      },
      {
        "date": "2027-01-17",
        "group": "B",
        "home": "Lizards",
        "away": "ESMTK Jégpárducok B"
      },
      {
        "date": "2027-01-17",
        "group": "B",
        "home": "Ligeti Jégkásák B",
        "away": "Ice Unicorns"
      },
      {
        "date": "2027-01-17",
        "group": "B",
        "home": "Óbudai Gepárd D",
        "away": "DJK SE"
      },
      {
        "date": "2027-01-17",
        "group": "A",
        "home": "Ligeti Jégkásák A",
        "away": "Vénfarkasok"
      },
      {
        "date": "2027-01-31",
        "group": "A",
        "home": "Alba Trashers Jégkorong Klub",
        "away": "DVTK Jegesmedvék"
      },
      {
        "date": "2027-01-31",
        "group": "A",
        "home": "Angels",
        "away": "ESMTK Jégkockák"
      },
      {
        "date": "2027-01-31",
        "group": "A",
        "home": "HKB Flashes II",
        "away": "Ligeti Jégkásák A"
      },
      {
        "date": "2027-01-31",
        "group": "B",
        "home": "Ice Unicorns",
        "away": "Lizards"
      },
      {
        "date": "2027-01-31",
        "group": "B",
        "home": "ESMTK Jégpárducok B",
        "away": "Óbudai Gepárd D"
      },
      {
        "date": "2027-01-31",
        "group": "B",
        "home": "DJK SE",
        "away": "Tatabányai Polipok"
      },
      {
        "date": "2027-01-31",
        "group": "B",
        "home": "Korongozoo VALOR",
        "away": "Ligeti Jégkásák B"
      },
      {
        "date": "2027-01-31",
        "group": "A",
        "home": "Vénfarkasok",
        "away": "VIP Blazing Blades"
      },
      {
        "date": "2027-02-07",
        "group": "B",
        "home": "Óbudai Gepárd D",
        "away": "Ice Unicorns"
      },
      {
        "date": "2027-02-07",
        "group": "B",
        "home": "Lizards",
        "away": "Korongozoo VALOR"
      },
      {
        "date": "2027-02-07",
        "group": "B",
        "home": "Tatabányai Polipok",
        "away": "ESMTK Jégpárducok B"
      }
    ],
    "scorers": [
      {
        "name": "Kokán Bálint",
        "team": "ESMTK Jégpárducok B",
        "gp": 4,
        "g": 14,
        "a": 2,
        "pts": 16,
        "pim": 4
      },
      {
        "name": "Erdős Péter",
        "team": "DJK SE",
        "gp": 4,
        "g": 11,
        "a": 2,
        "pts": 13,
        "pim": 2
      },
      {
        "name": "Varga Dávid Ferenc",
        "team": "Tatabányai Polipok",
        "gp": 4,
        "g": 10,
        "a": 3,
        "pts": 13,
        "pim": 2
      },
      {
        "name": "Balázs Levente",
        "team": "DJK SE",
        "gp": 3,
        "g": 6,
        "a": 5,
        "pts": 11,
        "pim": 0
      },
      {
        "name": "Neumann Patrik",
        "team": "Lizards",
        "gp": 2,
        "g": 5,
        "a": 5,
        "pts": 10,
        "pim": 0
      },
      {
        "name": "Ertly László",
        "team": "Lizards",
        "gp": 4,
        "g": 5,
        "a": 3,
        "pts": 8,
        "pim": 0
      },
      {
        "name": "Bonhardt Tibor",
        "team": "ESMTK Jégpárducok B",
        "gp": 4,
        "g": 5,
        "a": 3,
        "pts": 8,
        "pim": 0
      },
      {
        "name": "Csaplár Krisztián",
        "team": "Tatabányai Polipok",
        "gp": 4,
        "g": 4,
        "a": 4,
        "pts": 8,
        "pim": 0
      },
      {
        "name": "Végh Ádám",
        "team": "Tatabányai Polipok",
        "gp": 4,
        "g": 4,
        "a": 4,
        "pts": 8,
        "pim": 0
      },
      {
        "name": "Mihalecz Dávid",
        "team": "ESMTK Jégpárducok B",
        "gp": 4,
        "g": 0,
        "a": 8,
        "pts": 8,
        "pim": 0
      },
      {
        "name": "Incze Péter",
        "team": "Ice Unicorns",
        "gp": 4,
        "g": 7,
        "a": 0,
        "pts": 7,
        "pim": 0,
        "us": true
      },
      {
        "name": "Herman Tibor",
        "team": "Lizards",
        "gp": 2,
        "g": 6,
        "a": 1,
        "pts": 7,
        "pim": 0
      },
      {
        "name": "Kokán Mihály",
        "team": "ESMTK Jégpárducok B",
        "gp": 4,
        "g": 4,
        "a": 3,
        "pts": 7,
        "pim": 0
      },
      {
        "name": "Vancsó Arnold",
        "team": "Tatabányai Polipok",
        "gp": 4,
        "g": 2,
        "a": 5,
        "pts": 7,
        "pim": 2
      },
      {
        "name": "Hufnagl László",
        "team": "ESMTK Jégpárducok B",
        "gp": 4,
        "g": 5,
        "a": 1,
        "pts": 6,
        "pim": 0
      }
    ],
    "attendance": {
      "homeGames": 2,
      "homeAvg": 72,
      "awayAvg": 33,
      "total": 209,
      "totalAvg": 52
    }
  },
  "ob4c": {
    "label": "OB4C",
    "season": "2026-2027",
    "championshipId": 4189,
    "ourGroup": "B",
    "matches": [
      {
        "id": 88415,
        "date": "2026-10-10",
        "time": "17:00",
        "opponent": "Séra Team",
        "home": false,
        "venue": "Mátyásföldi Jégcsarnok",
        "logo": "assets/csapatok/sera-team.png",
        "us": 4,
        "them": 2
      },
      {
        "id": 88422,
        "date": "2026-11-15",
        "time": "18:15",
        "opponent": "FTC-Telekom",
        "home": false,
        "venue": "FTC Sátras Jégpálya",
        "logo": "assets/csapatok/ftc-telekom.png",
        "us": 8,
        "them": 7
      },
      {
        "id": 88419,
        "date": "2026-11-22",
        "time": "18:50",
        "opponent": "Kohász",
        "home": true,
        "venue": "Ifj. Ocskay Gábor Jégcsarnok, C pálya",
        "logo": "assets/csapatok/kohasz.png",
        "us": 4,
        "them": 0
      },
      {
        "id": 88424,
        "date": "2026-11-29",
        "time": "13:50",
        "opponent": "Újpesti Ragadozók",
        "home": true,
        "venue": "Ifj. Ocskay Gábor Jégcsarnok, C pálya",
        "logo": "assets/csapatok/ujpesti-ragadozok.png",
        "us": 13,
        "them": 2
      },
      {
        "id": 88426,
        "date": "2026-12-12",
        "time": "11:15",
        "opponent": "Lehel HC Amatőr",
        "home": false,
        "venue": "Hatvani Jégpálya",
        "logo": "assets/csapatok/lehel-hc-amator.png",
        "us": 3,
        "them": 1
      },
      {
        "id": 88432,
        "date": "2027-01-24",
        "opponent": "ESMTK Jégtörők",
        "home": true,
        "venue": "Ifj. Ocskay Gábor Jégcsarnok, C pálya",
        "logo": "assets/csapatok/esmtk-jegtorok.png",
        "us": null,
        "them": null
      }
    ],
    "groups": [
      {
        "name": "A csoport",
        "group": "A",
        "standings": [
          {
            "team": "HKB Flashes I",
            "gp": 5,
            "w": 4,
            "otw": 0,
            "sow": 1,
            "otl": 0,
            "sol": 0,
            "v": 0,
            "gf": 27,
            "ga": 7,
            "pts": 14,
            "logo": "assets/csapatok/hkb-flashes-i.png"
          },
          {
            "team": "ESMTK Jégpárducok",
            "gp": 5,
            "w": 4,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 1,
            "gf": 28,
            "ga": 12,
            "pts": 12,
            "logo": "assets/csapatok/esmtk-jegparducok.png"
          },
          {
            "team": "Algyői Olajosok",
            "gp": 4,
            "w": 2,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 2,
            "gf": 17,
            "ga": 15,
            "pts": 6,
            "logo": "assets/csapatok/algyoi-olajosok.png"
          },
          {
            "team": "VIP Crazy Zombies",
            "gp": 4,
            "w": 1,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 1,
            "v": 2,
            "gf": 8,
            "ga": 22,
            "pts": 4,
            "logo": "assets/csapatok/vip-crazy-zombies.png"
          },
          {
            "team": "VIP Wizards",
            "gp": 4,
            "w": 1,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 3,
            "gf": 13,
            "ga": 21,
            "pts": 3,
            "logo": "assets/csapatok/vip-wizards.png"
          },
          {
            "team": "Óbudai Gepárd C",
            "gp": 4,
            "w": 1,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 3,
            "gf": 14,
            "ga": 20,
            "pts": 3,
            "logo": "assets/csapatok/obudai-gepard-c.png"
          },
          {
            "team": "Kárpáti Farkasok",
            "gp": 4,
            "w": 1,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 3,
            "gf": 9,
            "ga": 19,
            "pts": 3,
            "logo": "assets/csapatok/karpati-farkasok.png"
          }
        ]
      },
      {
        "name": "B csoport",
        "group": "B",
        "standings": [
          {
            "team": "Ice Unicorns",
            "gp": 5,
            "w": 5,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 0,
            "gf": 32,
            "ga": 12,
            "pts": 15,
            "logo": "assets/logo/logo.jpg",
            "us": true
          },
          {
            "team": "ESMTK Jégtörők",
            "gp": 4,
            "w": 3,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 1,
            "gf": 30,
            "ga": 12,
            "pts": 9,
            "logo": "assets/csapatok/esmtk-jegtorok.png"
          },
          {
            "team": "Újpesti Ragadozók",
            "gp": 4,
            "w": 2,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 2,
            "gf": 14,
            "ga": 19,
            "pts": 6,
            "logo": "assets/csapatok/ujpesti-ragadozok.png"
          },
          {
            "team": "Lehel HC Amatőr",
            "gp": 4,
            "w": 2,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 2,
            "gf": 18,
            "ga": 9,
            "pts": 6,
            "logo": "assets/csapatok/lehel-hc-amator.png"
          },
          {
            "team": "Kohász",
            "gp": 4,
            "w": 2,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 2,
            "gf": 12,
            "ga": 14,
            "pts": 6,
            "logo": "assets/csapatok/kohasz.png"
          },
          {
            "team": "FTC-Telekom",
            "gp": 5,
            "w": 1,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 4,
            "gf": 15,
            "ga": 41,
            "pts": 3,
            "logo": "assets/csapatok/ftc-telekom.png"
          },
          {
            "team": "Séra Team",
            "gp": 4,
            "w": 0,
            "otw": 0,
            "sow": 0,
            "otl": 0,
            "sol": 0,
            "v": 4,
            "gf": 9,
            "ga": 23,
            "pts": 0,
            "logo": "assets/csapatok/sera-team.png"
          }
        ]
      }
    ],
    "teams": {
      "Kárpáti Farkasok": {
        "logo": "assets/csapatok/karpati-farkasok.png",
        "group": "A"
      },
      "Óbudai Gepárd C": {
        "logo": "assets/csapatok/obudai-gepard-c.png",
        "group": "A"
      },
      "Séra Team": {
        "logo": "assets/csapatok/sera-team.png",
        "group": "B"
      },
      "Ice Unicorns": {
        "logo": "assets/logo/logo.jpg",
        "group": "B"
      },
      "VIP Crazy Zombies": {
        "logo": "assets/csapatok/vip-crazy-zombies.png",
        "group": "A"
      },
      "HKB Flashes I": {
        "logo": "assets/csapatok/hkb-flashes-i.png",
        "group": "A"
      },
      "Újpesti Ragadozók": {
        "logo": "assets/csapatok/ujpesti-ragadozok.png",
        "group": "B"
      },
      "FTC-Telekom": {
        "logo": "assets/csapatok/ftc-telekom.png",
        "group": "B"
      },
      "ESMTK Jégpárducok": {
        "logo": "assets/csapatok/esmtk-jegparducok.png",
        "group": "A"
      },
      "VIP Wizards": {
        "logo": "assets/csapatok/vip-wizards.png",
        "group": "A"
      },
      "Kohász": {
        "logo": "assets/csapatok/kohasz.png",
        "group": "B"
      },
      "Lehel HC Amatőr": {
        "logo": "assets/csapatok/lehel-hc-amator.png",
        "group": "B"
      },
      "ESMTK Jégtörők": {
        "logo": "assets/csapatok/esmtk-jegtorok.png",
        "group": "B"
      },
      "Algyői Olajosok": {
        "logo": "assets/csapatok/algyoi-olajosok.png",
        "group": "A"
      }
    },
    "games": [
      {
        "date": "2026-10-10",
        "group": "A",
        "time": "17:00",
        "home": "Kárpáti Farkasok",
        "away": "Óbudai Gepárd C",
        "hs": 3,
        "as": 7
      },
      {
        "date": "2026-10-10",
        "group": "B",
        "time": "17:00",
        "home": "Séra Team",
        "away": "Ice Unicorns",
        "hs": 2,
        "as": 4
      },
      {
        "date": "2026-10-10",
        "group": "A",
        "time": "19:40",
        "home": "VIP Crazy Zombies",
        "away": "HKB Flashes I",
        "hs": 3,
        "as": 4,
        "ot": true
      },
      {
        "date": "2026-10-10",
        "group": "B",
        "time": "20:45",
        "home": "Újpesti Ragadozók",
        "away": "FTC-Telekom",
        "hs": 6,
        "as": 0
      },
      {
        "date": "2026-10-11",
        "group": "A",
        "time": "11:15",
        "home": "ESMTK Jégpárducok",
        "away": "VIP Wizards",
        "hs": 6,
        "as": 3
      },
      {
        "date": "2026-10-11",
        "group": "B",
        "time": "18:00",
        "home": "Kohász",
        "away": "Lehel HC Amatőr",
        "hs": 1,
        "as": 4
      },
      {
        "date": "2026-10-17",
        "group": "B",
        "time": "16:15",
        "home": "ESMTK Jégtörők",
        "away": "Séra Team",
        "hs": 9,
        "as": 2
      },
      {
        "date": "2026-10-24",
        "group": "A",
        "time": "10:30",
        "home": "HKB Flashes I",
        "away": "Kárpáti Farkasok",
        "hs": 6,
        "as": 0
      },
      {
        "date": "2026-10-24",
        "group": "A",
        "time": "20:00",
        "home": "Óbudai Gepárd C",
        "away": "ESMTK Jégpárducok",
        "hs": 3,
        "as": 5
      },
      {
        "date": "2026-10-25",
        "group": "A",
        "home": "Algyői Olajosok",
        "away": "VIP Crazy Zombies",
        "hs": 5,
        "as": 0
      },
      {
        "date": "2026-10-25",
        "group": "B",
        "time": "15:40",
        "home": "FTC-Telekom",
        "away": "Lehel HC Amatőr",
        "hs": 1,
        "as": 11
      },
      {
        "date": "2026-11-13",
        "group": "B",
        "time": "20:00",
        "home": "Lehel HC Amatőr",
        "away": "Újpesti Ragadozók",
        "hs": 2,
        "as": 4
      },
      {
        "date": "2026-11-14",
        "group": "A",
        "time": "18:00",
        "home": "Kárpáti Farkasok",
        "away": "Algyői Olajosok",
        "hs": 3,
        "as": 2
      },
      {
        "date": "2026-11-14",
        "group": "B",
        "time": "19:45",
        "home": "Kohász",
        "away": "ESMTK Jégtörők",
        "hs": 4,
        "as": 3
      },
      {
        "date": "2026-11-15",
        "group": "B",
        "time": "18:15",
        "home": "FTC-Telekom",
        "away": "Ice Unicorns",
        "hs": 7,
        "as": 8
      },
      {
        "date": "2026-11-15",
        "group": "A",
        "time": "21:00",
        "home": "VIP Wizards",
        "away": "Óbudai Gepárd C",
        "hs": 3,
        "as": 2
      },
      {
        "date": "2026-11-21",
        "group": "A",
        "time": "19:15",
        "home": "ESMTK Jégpárducok",
        "away": "HKB Flashes I",
        "hs": 1,
        "as": 3
      },
      {
        "date": "2026-11-22",
        "group": "B",
        "time": "18:50",
        "home": "Ice Unicorns",
        "away": "Kohász",
        "hs": 4,
        "as": 0
      },
      {
        "date": "2026-11-28",
        "group": "B",
        "time": "16:15",
        "home": "ESMTK Jégtörők",
        "away": "FTC-Telekom",
        "hs": 14,
        "as": 4
      },
      {
        "date": "2026-11-28",
        "group": "B",
        "time": "19:00",
        "home": "Séra Team",
        "away": "Kohász",
        "hs": 3,
        "as": 7
      },
      {
        "date": "2026-11-29",
        "group": "B",
        "time": "13:50",
        "home": "Ice Unicorns",
        "away": "Újpesti Ragadozók",
        "hs": 13,
        "as": 2
      },
      {
        "date": "2026-11-29",
        "group": "A",
        "time": "16:45",
        "home": "VIP Crazy Zombies",
        "away": "Kárpáti Farkasok",
        "hs": 4,
        "as": 3
      },
      {
        "date": "2026-11-29",
        "group": "A",
        "time": "18:30",
        "home": "Algyői Olajosok",
        "away": "ESMTK Jégpárducok",
        "hs": 2,
        "as": 6
      },
      {
        "date": "2026-11-29",
        "group": "A",
        "time": "20:05",
        "home": "HKB Flashes I",
        "away": "VIP Wizards",
        "hs": 5,
        "as": 1
      },
      {
        "date": "2026-12-12",
        "group": "B",
        "time": "11:15",
        "home": "Lehel HC Amatőr",
        "away": "Ice Unicorns",
        "hs": 1,
        "as": 3
      },
      {
        "date": "2026-12-13",
        "group": "A",
        "time": "13:15",
        "home": "Óbudai Gepárd C",
        "away": "HKB Flashes I",
        "hs": 2,
        "as": 9
      },
      {
        "date": "2026-12-13",
        "group": "A",
        "time": "15:15",
        "home": "ESMTK Jégpárducok",
        "away": "VIP Crazy Zombies",
        "hs": 10,
        "as": 1
      },
      {
        "date": "2026-12-13",
        "group": "B",
        "time": "15:30",
        "home": "FTC-Telekom",
        "away": "Séra Team",
        "hs": 3,
        "as": 2
      },
      {
        "date": "2026-12-13",
        "group": "A",
        "time": "17:45",
        "home": "VIP Wizards",
        "away": "Algyői Olajosok",
        "hs": 6,
        "as": 8
      },
      {
        "date": "2026-12-13",
        "group": "B",
        "time": "20:15",
        "home": "Újpesti Ragadozók",
        "away": "ESMTK Jégtörők",
        "hs": 2,
        "as": 4
      },
      {
        "date": "2027-01-08",
        "group": "B",
        "time": "21:00",
        "home": "Séra Team",
        "away": "Újpesti Ragadozók"
      },
      {
        "date": "2027-01-10",
        "group": "A",
        "home": "Algyői Olajosok",
        "away": "Óbudai Gepárd C"
      },
      {
        "date": "2027-01-10",
        "group": "A",
        "home": "VIP Crazy Zombies",
        "away": "VIP Wizards"
      },
      {
        "date": "2027-01-10",
        "group": "B",
        "home": "Kohász",
        "away": "FTC-Telekom"
      },
      {
        "date": "2027-01-10",
        "group": "B",
        "home": "ESMTK Jégtörők",
        "away": "Lehel HC Amatőr"
      },
      {
        "date": "2027-01-10",
        "group": "A",
        "time": "13:45",
        "home": "Kárpáti Farkasok",
        "away": "ESMTK Jégpárducok"
      },
      {
        "date": "2027-01-24",
        "group": "A",
        "home": "HKB Flashes I",
        "away": "Algyői Olajosok"
      },
      {
        "date": "2027-01-24",
        "group": "A",
        "home": "VIP Wizards",
        "away": "Kárpáti Farkasok"
      },
      {
        "date": "2027-01-24",
        "group": "A",
        "home": "Óbudai Gepárd C",
        "away": "VIP Crazy Zombies"
      },
      {
        "date": "2027-01-24",
        "group": "B",
        "home": "Ice Unicorns",
        "away": "ESMTK Jégtörők"
      },
      {
        "date": "2027-01-24",
        "group": "B",
        "home": "Újpesti Ragadozók",
        "away": "Kohász"
      },
      {
        "date": "2027-01-24",
        "group": "B",
        "home": "Lehel HC Amatőr",
        "away": "Séra Team"
      }
    ],
    "scorers": [
      {
        "name": "Schmidt Zsolt",
        "team": "Ice Unicorns",
        "gp": 5,
        "g": 6,
        "a": 7,
        "pts": 13,
        "pim": 6,
        "us": true
      },
      {
        "name": "Gál Martin",
        "team": "ESMTK Jégtörők",
        "gp": 4,
        "g": 10,
        "a": 0,
        "pts": 10,
        "pim": 0
      },
      {
        "name": "Visnyei Balázs",
        "team": "Ice Unicorns",
        "gp": 5,
        "g": 7,
        "a": 3,
        "pts": 10,
        "pim": 0,
        "us": true
      },
      {
        "name": "László Zoltán",
        "team": "FTC-Telekom",
        "gp": 4,
        "g": 6,
        "a": 2,
        "pts": 8,
        "pim": 0
      },
      {
        "name": "Kern Ádám",
        "team": "FTC-Telekom",
        "gp": 4,
        "g": 4,
        "a": 4,
        "pts": 8,
        "pim": 8
      },
      {
        "name": "Zima Péter",
        "team": "FTC-Telekom",
        "gp": 5,
        "g": 2,
        "a": 6,
        "pts": 8,
        "pim": 0
      },
      {
        "name": "Varga Tamás Péter",
        "team": "ESMTK Jégtörők",
        "gp": 4,
        "g": 5,
        "a": 2,
        "pts": 7,
        "pim": 0
      },
      {
        "name": "Varga Attila",
        "team": "Ice Unicorns",
        "gp": 5,
        "g": 2,
        "a": 5,
        "pts": 7,
        "pim": 4,
        "us": true
      },
      {
        "name": "Fischer Zsolt",
        "team": "Ice Unicorns",
        "gp": 5,
        "g": 2,
        "a": 5,
        "pts": 7,
        "pim": 0,
        "us": true
      },
      {
        "name": "Juhász Ferenc Hunor",
        "team": "Kohász",
        "gp": 4,
        "g": 6,
        "a": 0,
        "pts": 6,
        "pim": 6
      },
      {
        "name": "Kovács Kornél",
        "team": "Lehel HC Amatőr",
        "gp": 4,
        "g": 5,
        "a": 1,
        "pts": 6,
        "pim": 2
      },
      {
        "name": "Mozsár Péter",
        "team": "Újpesti Ragadozók",
        "gp": 4,
        "g": 5,
        "a": 1,
        "pts": 6,
        "pim": 2
      },
      {
        "name": "Torma-Birgés Tibor",
        "team": "Lehel HC Amatőr",
        "gp": 4,
        "g": 3,
        "a": 2,
        "pts": 5,
        "pim": 2
      },
      {
        "name": "Antoni Krisztián",
        "team": "ESMTK Jégtörők",
        "gp": 4,
        "g": 3,
        "a": 2,
        "pts": 5,
        "pim": 6
      },
      {
        "name": "Martonosi Márk",
        "team": "ESMTK Jégtörők",
        "gp": 4,
        "g": 2,
        "a": 3,
        "pts": 5,
        "pim": 2
      }
    ],
    "attendance": {
      "homeGames": 2,
      "homeAvg": 37,
      "awayAvg": 46,
      "total": 212,
      "totalAvg": 42
    }
  }
};

// A saját meccseink jegyzőkönyve – ebből számolódnak a játékoskártyák.
window.GAME_STATS = [
  {
    "id": 88464,
    "date": "2026-10-03",
    "league": "ob4d",
    "opponent": "Tatabányai Polipok",
    "home": true,
    "us": 3,
    "them": 7,
    "skaters": {
      "Mádi Tamás": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Gévai Ádám": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Szikrácska": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "KristályPatkó": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Villámpatkó": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Hópehely": {
        "g": 0,
        "a": 0,
        "pim": 2,
        "pm": 0
      },
      "Patkószörny": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Mályvacukor": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Tóth Dávid": {
        "g": 1,
        "a": 0,
        "pim": 0,
        "pm": 1
      },
      "Incze Péter": {
        "g": 2,
        "a": 0,
        "pim": 0,
        "pm": 2
      },
      "Küzdy László": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Vajda Krisztián": {
        "g": 0,
        "a": 0,
        "pim": 2,
        "pm": 0
      },
      "Visnyei-Beron Cecilia": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Fecske": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Pitypang": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Pöttömke": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Baróta Gábor": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      }
    },
    "goalies": {
      "Baróta Gábor": {
        "ga": 7,
        "min": 60,
        "sv": 28
      }
    },
    "periods": [
      {
        "p": "1",
        "us": 1,
        "them": 4
      },
      {
        "p": "2",
        "us": 1,
        "them": 1
      },
      {
        "p": "3",
        "us": 1,
        "them": 2
      }
    ],
    "shots": {
      "us": [
        4,
        7,
        8
      ],
      "them": [
        12,
        12,
        11
      ]
    },
    "pp": {
      "n": 3,
      "g": 0,
      "t": 314
    },
    "pk": {
      "n": 2,
      "ga": 0,
      "t": 194
    },
    "oppGk": {
      "sv": 16,
      "ga": 3
    },
    "lines": [
      {
        "row": "gk",
        "players": [
          {
            "pos": "gk",
            "nick": "Baróta Gábor",
            "num": 39,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147875/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "1",
        "players": [
          {
            "pos": "ld",
            "nick": "Mádi Tamás",
            "num": 1,
            "cap": "A",
            "pic": "https://ivr-api.icehockey.hu/storage/media/97889/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Gévai Ádám",
            "num": 6,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147811/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "Szikrácska",
            "num": 31,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147724/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "KristályPatkó",
            "num": 87,
            "pic": "https://ivr-api.icehockey.hu/storage/media/148033/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "Villámpatkó",
            "num": 10,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147771/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "2",
        "players": [
          {
            "pos": "ld",
            "nick": "Hópehely",
            "num": 20,
            "cap": "A",
            "pic": "https://ivr-api.icehockey.hu/storage/media/98447/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Patkószörny",
            "num": 13,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147767/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "Mályvacukor",
            "num": 67,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147789/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Tóth Dávid",
            "num": 86,
            "pic": "https://ivr-api.icehockey.hu/storage/media/149995/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "Incze Péter",
            "num": 28,
            "pic": "https://ivr-api.icehockey.hu/storage/media/81396/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "3",
        "players": [
          {
            "pos": "ld",
            "nick": "Küzdy László",
            "num": 77,
            "pic": "https://ivr-api.icehockey.hu/storage/media/82169/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Vajda Krisztián",
            "num": 16,
            "pic": "https://ivr-api.icehockey.hu/storage/media/95307/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "Visnyei-Beron Cecilia",
            "num": 72,
            "pic": "https://ivr-api.icehockey.hu/storage/media/161693/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Fecske",
            "num": 14,
            "cap": "C",
            "pic": "https://ivr-api.icehockey.hu/storage/media/147799/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "Pitypang",
            "num": 15,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147463/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "4",
        "players": [
          {
            "pos": "lw",
            "nick": "Pöttömke",
            "num": 9,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147743/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      }
    ],
    "events": [
      {
        "per": "1",
        "t": "01:37",
        "kind": "gol",
        "us": false,
        "who": "Makszim Zsombor",
        "num": 32,
        "score": [
          0,
          1
        ]
      },
      {
        "per": "1",
        "t": "03:25",
        "kind": "gol",
        "us": false,
        "who": "Varga Dávid Ferenc",
        "num": 82,
        "score": [
          0,
          2
        ]
      },
      {
        "per": "1",
        "t": "06:22",
        "kind": "gol",
        "us": false,
        "who": "Végh Ádám",
        "num": 24,
        "score": [
          0,
          3
        ],
        "a": [
          "Csóka Kristóf"
        ]
      },
      {
        "per": "1",
        "t": "07:18",
        "kind": "gol",
        "us": true,
        "who": "Incze Péter",
        "num": 28,
        "score": [
          1,
          3
        ]
      },
      {
        "per": "1",
        "t": "18:54",
        "kind": "gol",
        "us": false,
        "who": "Végh Ádám",
        "num": 24,
        "score": [
          1,
          4
        ],
        "a": [
          "Vancsó Arnold"
        ],
        "gwg": true
      },
      {
        "per": "1",
        "t": "20:00",
        "kind": "kiall",
        "us": true,
        "who": "Vajda Krisztián",
        "num": 16,
        "min": 2,
        "cause": "magasan tartott bot"
      },
      {
        "per": "2",
        "t": "23:39",
        "kind": "kiall",
        "us": false,
        "who": "Péter Gábor",
        "num": 70,
        "min": 2,
        "cause": "keresztbe tartott bot"
      },
      {
        "per": "2",
        "t": "24:53",
        "kind": "kiall",
        "us": true,
        "who": "Hópehely",
        "num": 20,
        "min": 2,
        "cause": "gáncsolás"
      },
      {
        "per": "2",
        "t": "29:23",
        "kind": "gol",
        "us": false,
        "who": "Végh Ádám",
        "num": 24,
        "score": [
          1,
          5
        ]
      },
      {
        "per": "2",
        "t": "29:34",
        "kind": "gol",
        "us": true,
        "who": "Incze Péter",
        "num": 28,
        "score": [
          2,
          5
        ]
      },
      {
        "per": "3",
        "t": "40:15",
        "kind": "gol",
        "us": true,
        "who": "Tóth Dávid",
        "num": 86,
        "score": [
          3,
          5
        ]
      },
      {
        "per": "3",
        "t": "42:27",
        "kind": "kiall",
        "us": false,
        "who": "Makszim Zsombor",
        "num": 32,
        "min": 2,
        "cause": "gáncsolás"
      },
      {
        "per": "3",
        "t": "44:59",
        "kind": "gol",
        "us": false,
        "who": "Makszim Zsombor",
        "num": 32,
        "score": [
          3,
          6
        ]
      },
      {
        "per": "3",
        "t": "45:43",
        "kind": "kiall",
        "us": false,
        "who": "Vancsó Arnold",
        "num": 75,
        "min": 2,
        "cause": "szabálytalan test-test elleni játék"
      },
      {
        "per": "3",
        "t": "56:15",
        "kind": "gol",
        "us": false,
        "who": "Csaplár Krisztián",
        "num": 81,
        "score": [
          3,
          7
        ]
      }
    ]
  },
  {
    "id": 88415,
    "date": "2026-10-10",
    "league": "ob4c",
    "opponent": "Séra Team",
    "home": false,
    "us": 4,
    "them": 2,
    "skaters": {
      "Fischer Zsolt": {
        "g": 0,
        "a": 2,
        "pim": 0,
        "pm": 2
      },
      "Pintér Mátyás": {
        "g": 1,
        "a": 0,
        "pim": 0,
        "pm": 1
      },
      "László Zoltán": {
        "g": 0,
        "a": 0,
        "pim": 2,
        "pm": 0
      },
      "Vargyasi-Dávid Áron": {
        "g": 0,
        "a": 2,
        "pim": 0,
        "pm": 1
      },
      "KristályPatkó": {
        "g": 1,
        "a": 0,
        "pim": 0,
        "pm": 1
      },
      "Katonka Péter": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Maszat": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Szikrácska": {
        "g": 0,
        "a": 1,
        "pim": 0,
        "pm": 1
      },
      "Schmidt Zsolt": {
        "g": 1,
        "a": 0,
        "pim": 2,
        "pm": 1
      },
      "Visnyei Balázs": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Csobaji Gáspár Áron": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Kovács Péter": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Varga Attila": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Nagy Dorina": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Hadnagy Csongor": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Kövesi Áron Péter": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      }
    },
    "goalies": {
      "Kövesi Áron Péter": {
        "ga": 2,
        "min": 60,
        "sv": 28,
        "w": true
      }
    },
    "periods": [
      {
        "p": "1",
        "us": 2,
        "them": 2
      },
      {
        "p": "2",
        "us": 0,
        "them": 0
      },
      {
        "p": "3",
        "us": 2,
        "them": 0
      }
    ],
    "shots": {
      "us": [
        12,
        12,
        13
      ],
      "them": [
        11,
        9,
        10
      ]
    },
    "pp": {
      "n": 2,
      "g": 1,
      "t": 127
    },
    "pk": {
      "n": 1,
      "ga": 0,
      "t": 120
    },
    "oppGk": {
      "sv": 34,
      "ga": 3
    },
    "lines": [
      {
        "row": "gk",
        "players": [
          {
            "pos": "gk",
            "nick": "Kövesi Áron Péter",
            "num": 1,
            "pic": "https://ivr-api.icehockey.hu/storage/media/118050/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "1",
        "players": [
          {
            "pos": "ld",
            "nick": "Fischer Zsolt",
            "num": 2,
            "cap": "C",
            "pic": "https://ivr-api.icehockey.hu/storage/media/98508/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Pintér Mátyás",
            "num": 95,
            "pic": "https://ivr-api.icehockey.hu/storage/media/115741/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "László Zoltán",
            "num": 14,
            "pic": "https://ivr-api.icehockey.hu/storage/media/86713/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Vargyasi-Dávid Áron",
            "num": 24,
            "cap": "A",
            "pic": "https://ivr-api.icehockey.hu/storage/media/95025/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "KristályPatkó",
            "num": 87,
            "pic": "https://ivr-api.icehockey.hu/storage/media/148033/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "2",
        "players": [
          {
            "pos": "ld",
            "nick": "Katonka Péter",
            "num": 88,
            "pic": "https://ivr-api.icehockey.hu/storage/media/92962/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Maszat",
            "num": 44,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147742/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "Szikrácska",
            "num": 40,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147724/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Schmidt Zsolt",
            "num": 91,
            "pic": "https://ivr-api.icehockey.hu/storage/media/96656/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "Visnyei Balázs",
            "num": 38,
            "pic": "https://ivr-api.icehockey.hu/storage/media/95029/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "3",
        "players": [
          {
            "pos": "ld",
            "nick": "Csobaji Gáspár Áron",
            "num": 63,
            "pic": "https://ivr-api.icehockey.hu/storage/media/95050/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Kovács Péter",
            "num": 31,
            "pic": "https://ivr-api.icehockey.hu/storage/media/81767/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "Varga Attila",
            "num": 90,
            "pic": "https://ivr-api.icehockey.hu/storage/media/97893/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Nagy Dorina",
            "num": 6,
            "pic": "https://ivr-api.icehockey.hu/storage/media/102873/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "Hadnagy Csongor",
            "num": 76,
            "cap": "A",
            "pic": "https://ivr-api.icehockey.hu/storage/media/97892/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      }
    ],
    "events": [
      {
        "per": "1",
        "t": "01:23",
        "kind": "gol",
        "us": false,
        "who": "Algács István",
        "num": 12,
        "score": [
          0,
          1
        ]
      },
      {
        "per": "1",
        "t": "02:27",
        "kind": "gol",
        "us": true,
        "who": "Schmidt Zsolt",
        "num": 91,
        "score": [
          1,
          1
        ],
        "a": [
          "Szikrácska"
        ]
      },
      {
        "per": "1",
        "t": "09:21",
        "kind": "gol",
        "us": true,
        "who": "",
        "score": [
          2,
          1
        ],
        "a": [
          "Vargyasi-Dávid Áron",
          "Fischer Zsolt"
        ]
      },
      {
        "per": "1",
        "t": "15:45",
        "kind": "gol",
        "us": false,
        "who": "Hladony Károly",
        "num": 37,
        "score": [
          2,
          2
        ],
        "a": [
          "Mikola Gábor"
        ]
      },
      {
        "per": "2",
        "t": "25:27",
        "kind": "kiall",
        "us": false,
        "who": "Hladony Károly",
        "num": 37,
        "min": 2,
        "cause": "gáncsolás"
      },
      {
        "per": "2",
        "t": "38:18",
        "kind": "kiall",
        "us": true,
        "who": "László Zoltán",
        "num": 14,
        "min": 2,
        "cause": "szabálytalan test-test elleni játék"
      },
      {
        "per": "3",
        "t": "50:42",
        "kind": "gol",
        "us": true,
        "who": "KristályPatkó",
        "num": 87,
        "score": [
          3,
          2
        ],
        "a": [
          "Fischer Zsolt"
        ],
        "gwg": true
      },
      {
        "per": "3",
        "t": "51:01",
        "kind": "kiall",
        "us": false,
        "who": "Fritz Krisztián",
        "num": 13,
        "min": 2,
        "cause": "ütés bottal"
      },
      {
        "per": "3",
        "t": "51:01",
        "kind": "kiall",
        "us": true,
        "who": "Schmidt Zsolt",
        "num": 91,
        "min": 2,
        "cause": "ütés bottal"
      },
      {
        "per": "3",
        "t": "57:02",
        "kind": "kiall",
        "us": false,
        "who": "Beé István",
        "num": 72,
        "min": 2
      },
      {
        "per": "3",
        "t": "57:09",
        "kind": "gol",
        "us": true,
        "who": "Pintér Mátyás",
        "num": 95,
        "score": [
          4,
          2
        ],
        "a": [
          "Vargyasi-Dávid Áron"
        ],
        "adv": "+1"
      }
    ]
  },
  {
    "id": 88942,
    "date": "2026-11-07",
    "league": "ob4d",
    "opponent": "DJK SE",
    "home": false,
    "us": 3,
    "them": 4,
    "skaters": {
      "Mádi Tamás": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Hópehely": {
        "g": 0,
        "a": 0,
        "pim": 4,
        "pm": 0
      },
      "Szikrácska": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Kinda Csaba": {
        "g": 1,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "KristályPatkó": {
        "g": 0,
        "a": 1,
        "pim": 0,
        "pm": 1
      },
      "Buborék": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Patkószörny": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Incze Péter": {
        "g": 1,
        "a": 0,
        "pim": 0,
        "pm": 1
      },
      "Fiala Liliána": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Villámpatkó": {
        "g": 1,
        "a": 0,
        "pim": 0,
        "pm": 1
      },
      "Vajda Krisztián": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Küzdy László": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Pitypang": {
        "g": 0,
        "a": 0,
        "pim": 2,
        "pm": 0
      },
      "Fecske": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Mályvacukor": {
        "g": 0,
        "a": 1,
        "pim": 0,
        "pm": 1
      },
      "Baróta Gábor": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      }
    },
    "goalies": {
      "Baróta Gábor": {
        "ga": 4,
        "min": 60,
        "sv": 26
      }
    },
    "periods": [
      {
        "p": "1",
        "us": 1,
        "them": 1
      },
      {
        "p": "2",
        "us": 1,
        "them": 1
      },
      {
        "p": "3",
        "us": 1,
        "them": 1
      },
      {
        "p": "SO",
        "us": 0,
        "them": 1
      }
    ],
    "shots": {
      "us": [
        10,
        6,
        1
      ],
      "them": [
        5,
        11,
        13,
        1
      ]
    },
    "pp": {
      "n": 4,
      "g": 1,
      "t": 368
    },
    "pk": {
      "n": 3,
      "ga": 1,
      "t": 296
    },
    "oppGk": {
      "sv": 14,
      "ga": 3
    },
    "lines": [
      {
        "row": "gk",
        "players": [
          {
            "pos": "gk",
            "nick": "Baróta Gábor",
            "num": 39,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147875/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "1",
        "players": [
          {
            "pos": "ld",
            "nick": "Mádi Tamás",
            "num": 1,
            "cap": "A",
            "pic": "https://ivr-api.icehockey.hu/storage/media/97889/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Hópehely",
            "num": 20,
            "cap": "A",
            "pic": "https://ivr-api.icehockey.hu/storage/media/98447/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "Szikrácska",
            "num": 31,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147724/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Kinda Csaba",
            "num": 23,
            "pic": "https://ivr-api.icehockey.hu/storage/media/97395/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "KristályPatkó",
            "num": 87,
            "pic": "https://ivr-api.icehockey.hu/storage/media/148033/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "2",
        "players": [
          {
            "pos": "ld",
            "nick": "Buborék",
            "num": 81,
            "pic": "https://ivr-api.icehockey.hu/storage/media/101448/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Patkószörny",
            "num": 13,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147767/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "Incze Péter",
            "num": 28,
            "pic": "https://ivr-api.icehockey.hu/storage/media/81396/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Fiala Liliána",
            "num": 66,
            "pic": "https://ivr-api.icehockey.hu/storage/media/161709/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "Villámpatkó",
            "num": 10,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147771/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "3",
        "players": [
          {
            "pos": "ld",
            "nick": "Vajda Krisztián",
            "num": 16,
            "pic": "https://ivr-api.icehockey.hu/storage/media/95307/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Küzdy László",
            "num": 77,
            "pic": "https://ivr-api.icehockey.hu/storage/media/82169/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "Pitypang",
            "num": 15,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147463/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Fecske",
            "num": 14,
            "cap": "C",
            "pic": "https://ivr-api.icehockey.hu/storage/media/147799/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "Mályvacukor",
            "num": 67,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147789/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      }
    ],
    "events": [
      {
        "per": "1",
        "t": "04:41",
        "kind": "gol",
        "us": false,
        "who": "Szőcs Andor",
        "num": 83,
        "score": [
          0,
          1
        ]
      },
      {
        "per": "1",
        "t": "09:16",
        "kind": "gol",
        "us": true,
        "who": "Incze Péter",
        "num": 28,
        "score": [
          1,
          1
        ],
        "a": [
          "Mályvacukor"
        ]
      },
      {
        "per": "1",
        "t": "13:41",
        "kind": "kiall",
        "us": false,
        "who": "Kiss Viktor",
        "num": 70,
        "min": 2,
        "cause": "akasztás"
      },
      {
        "per": "2",
        "t": "22:07",
        "kind": "kiall",
        "us": false,
        "who": "Turi László",
        "num": 86,
        "min": 2,
        "cause": "durvaság"
      },
      {
        "per": "2",
        "t": "25:42",
        "kind": "kiall",
        "us": true,
        "who": "Pitypang",
        "num": 15,
        "min": 2,
        "cause": "szabálytalan test-test elleni játék"
      },
      {
        "per": "2",
        "t": "28:35",
        "kind": "kiall",
        "us": false,
        "who": "Erdős Péter",
        "num": 4,
        "min": 2,
        "cause": "gáncsolás"
      },
      {
        "per": "2",
        "t": "31:00",
        "kind": "gol",
        "us": false,
        "who": "Erdős Péter",
        "num": 4,
        "score": [
          1,
          2
        ]
      },
      {
        "per": "2",
        "t": "35:35",
        "kind": "kiall",
        "us": true,
        "who": "Hópehely",
        "num": 20,
        "min": 2,
        "cause": "ütés bottal"
      },
      {
        "per": "2",
        "t": "38:51",
        "kind": "kiall",
        "us": false,
        "who": "Nagy Gergely",
        "num": 19,
        "min": 2,
        "cause": "akasztás"
      },
      {
        "per": "2",
        "t": "38:59",
        "kind": "gol",
        "us": true,
        "who": "Kinda Csaba",
        "num": 23,
        "score": [
          2,
          2
        ],
        "a": [
          "KristályPatkó"
        ],
        "adv": "+1"
      },
      {
        "per": "3",
        "t": "41:06",
        "kind": "kiall",
        "us": true,
        "who": "Hópehely",
        "num": 20,
        "min": 2,
        "cause": "akasztás"
      },
      {
        "per": "3",
        "t": "42:02",
        "kind": "gol",
        "us": false,
        "who": "Erdős Péter",
        "num": 4,
        "score": [
          2,
          3
        ],
        "adv": "+1"
      },
      {
        "per": "3",
        "t": "58:19",
        "kind": "gol",
        "us": true,
        "who": "Villámpatkó",
        "num": 10,
        "score": [
          3,
          3
        ]
      },
      {
        "per": "SO",
        "t": "60:00",
        "kind": "gol",
        "us": false,
        "who": "Csonka János",
        "num": 12,
        "score": [
          3,
          4
        ]
      }
    ]
  },
  {
    "id": 88422,
    "date": "2026-11-15",
    "league": "ob4c",
    "opponent": "FTC-Telekom",
    "home": false,
    "us": 8,
    "them": 7,
    "skaters": {
      "Fischer Zsolt": {
        "g": 1,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Pintér Mátyás": {
        "g": 0,
        "a": 2,
        "pim": 0,
        "pm": 1
      },
      "KristályPatkó": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Schmidt Zsolt": {
        "g": 1,
        "a": 0,
        "pim": 2,
        "pm": 1
      },
      "László Zoltán": {
        "g": 1,
        "a": 1,
        "pim": 0,
        "pm": 1
      },
      "Katonka Péter": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Buborék": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Varga Attila": {
        "g": 1,
        "a": 1,
        "pim": 0,
        "pm": 2
      },
      "Nagy Dorina": {
        "g": 0,
        "a": 2,
        "pim": 0,
        "pm": 1
      },
      "Visnyei Balázs": {
        "g": 2,
        "a": 1,
        "pim": 0,
        "pm": 2
      },
      "Maszat": {
        "g": 1,
        "a": 0,
        "pim": 0,
        "pm": 1
      },
      "Wilhelm Viktor": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Kovács Péter": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Tobik János": {
        "g": 1,
        "a": 0,
        "pim": 0,
        "pm": 1
      },
      "Hadnagy Csongor": {
        "g": 0,
        "a": 1,
        "pim": 0,
        "pm": 1
      },
      "Szikrácska": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Kövesi Áron Péter": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      }
    },
    "goalies": {
      "Kövesi Áron Péter": {
        "ga": 7,
        "min": 60,
        "sv": 23,
        "w": true
      }
    },
    "periods": [
      {
        "p": "1",
        "us": 0,
        "them": 3
      },
      {
        "p": "2",
        "us": 3,
        "them": 2
      },
      {
        "p": "3",
        "us": 5,
        "them": 2
      }
    ],
    "shots": {
      "us": [
        12,
        10,
        8
      ],
      "them": [
        7,
        8,
        15
      ]
    },
    "pp": {
      "n": 5,
      "g": 2,
      "t": 437
    },
    "pk": {
      "n": 2,
      "ga": 1,
      "t": 138
    },
    "oppGk": {
      "sv": 22,
      "ga": 8
    },
    "lines": [
      {
        "row": "gk",
        "players": [
          {
            "pos": "gk",
            "nick": "Kövesi Áron Péter",
            "num": 1,
            "pic": "https://ivr-api.icehockey.hu/storage/media/118050/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "1",
        "players": [
          {
            "pos": "ld",
            "nick": "Fischer Zsolt",
            "num": 2,
            "cap": "C",
            "pic": "https://ivr-api.icehockey.hu/storage/media/98508/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Pintér Mátyás",
            "num": 95,
            "pic": "https://ivr-api.icehockey.hu/storage/media/115741/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "KristályPatkó",
            "num": 87,
            "pic": "https://ivr-api.icehockey.hu/storage/media/148033/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Schmidt Zsolt",
            "num": 91,
            "pic": "https://ivr-api.icehockey.hu/storage/media/96656/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "László Zoltán",
            "num": 14,
            "pic": "https://ivr-api.icehockey.hu/storage/media/86713/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "2",
        "players": [
          {
            "pos": "ld",
            "nick": "Katonka Péter",
            "num": 88,
            "pic": "https://ivr-api.icehockey.hu/storage/media/92962/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Buborék",
            "num": 81,
            "pic": "https://ivr-api.icehockey.hu/storage/media/101448/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "Varga Attila",
            "num": 90,
            "pic": "https://ivr-api.icehockey.hu/storage/media/97893/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Nagy Dorina",
            "num": 6,
            "pic": "https://ivr-api.icehockey.hu/storage/media/102873/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "Visnyei Balázs",
            "num": 38,
            "cap": "A",
            "pic": "https://ivr-api.icehockey.hu/storage/media/95029/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "3",
        "players": [
          {
            "pos": "ld",
            "nick": "Maszat",
            "num": 44,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147742/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Wilhelm Viktor",
            "num": 98,
            "pic": "https://ivr-api.icehockey.hu/storage/media/97180/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "Kovács Péter",
            "num": 31,
            "pic": "https://ivr-api.icehockey.hu/storage/media/81767/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Tobik János",
            "num": 5,
            "pic": "https://ivr-api.icehockey.hu/storage/media/100006/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "Hadnagy Csongor",
            "num": 76,
            "cap": "A",
            "pic": "https://ivr-api.icehockey.hu/storage/media/97892/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "4",
        "players": [
          {
            "pos": "lw",
            "nick": "Szikrácska",
            "num": 40,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147724/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      }
    ],
    "events": [
      {
        "per": "1",
        "t": "04:44",
        "kind": "kiall",
        "us": false,
        "who": "",
        "min": 2
      },
      {
        "per": "1",
        "t": "05:49",
        "kind": "gol",
        "us": false,
        "who": "Kern Ádám",
        "num": 17,
        "score": [
          0,
          1
        ],
        "a": [
          "Zima Péter"
        ],
        "adv": "-1"
      },
      {
        "per": "1",
        "t": "11:44",
        "kind": "gol",
        "us": false,
        "who": "Zima Péter",
        "num": 66,
        "score": [
          0,
          2
        ],
        "a": [
          "Kern Ádám"
        ]
      },
      {
        "per": "1",
        "t": "18:26",
        "kind": "gol",
        "us": false,
        "who": "László Zoltán",
        "num": 9,
        "score": [
          0,
          3
        ],
        "a": [
          "Bodzák Ferenc"
        ]
      },
      {
        "per": "2",
        "t": "21:37",
        "kind": "kiall",
        "us": true,
        "who": "",
        "min": 2
      },
      {
        "per": "2",
        "t": "22:58",
        "kind": "gol",
        "us": false,
        "who": "Kern Ádám",
        "num": 17,
        "score": [
          0,
          4
        ],
        "a": [
          "László Zoltán",
          "Zima Péter"
        ],
        "adv": "+1"
      },
      {
        "per": "2",
        "t": "26:10",
        "kind": "kiall",
        "us": true,
        "who": "Schmidt Zsolt",
        "num": 91,
        "min": 2
      },
      {
        "per": "2",
        "t": "27:07",
        "kind": "kiall",
        "us": false,
        "who": "Kecső Dávid",
        "num": 11,
        "min": 2,
        "cause": "gáncsolás"
      },
      {
        "per": "2",
        "t": "29:07",
        "kind": "gol",
        "us": true,
        "who": "Visnyei Balázs",
        "num": 38,
        "score": [
          1,
          4
        ],
        "a": [
          "Nagy Dorina"
        ],
        "adv": "+1"
      },
      {
        "per": "2",
        "t": "32:22",
        "kind": "kiall",
        "us": false,
        "who": "Ács Ferenc Dániel",
        "num": 46,
        "min": 2
      },
      {
        "per": "2",
        "t": "32:42",
        "kind": "gol",
        "us": true,
        "who": "Fischer Zsolt",
        "num": 2,
        "score": [
          2,
          4
        ],
        "a": [
          "Pintér Mátyás",
          "László Zoltán"
        ],
        "adv": "+1"
      },
      {
        "per": "2",
        "t": "34:35",
        "kind": "gol",
        "us": false,
        "who": "László Zoltán",
        "num": 9,
        "score": [
          2,
          5
        ],
        "a": [
          "Zima Péter",
          "Kern Ádám"
        ]
      },
      {
        "per": "2",
        "t": "39:38",
        "kind": "gol",
        "us": true,
        "who": "Maszat",
        "num": 44,
        "score": [
          3,
          5
        ]
      },
      {
        "per": "3",
        "t": "40:29",
        "kind": "gol",
        "us": true,
        "who": "László Zoltán",
        "num": 14,
        "score": [
          4,
          5
        ],
        "a": [
          "Pintér Mátyás"
        ]
      },
      {
        "per": "3",
        "t": "41:20",
        "kind": "gol",
        "us": true,
        "who": "Visnyei Balázs",
        "num": 38,
        "score": [
          5,
          5
        ],
        "a": [
          "Nagy Dorina",
          "Varga Attila"
        ]
      },
      {
        "per": "3",
        "t": "43:00",
        "kind": "gol",
        "us": true,
        "who": "Tobik János",
        "num": 5,
        "score": [
          6,
          5
        ]
      },
      {
        "per": "3",
        "t": "43:43",
        "kind": "gol",
        "us": false,
        "who": "László Zoltán",
        "num": 9,
        "score": [
          6,
          6
        ],
        "a": [
          "Zima Péter"
        ]
      },
      {
        "per": "3",
        "t": "46:21",
        "kind": "kiall",
        "us": false,
        "who": "Farkas Gergely",
        "num": 56,
        "min": 2,
        "cause": "szabálytalan test-test elleni játék"
      },
      {
        "per": "3",
        "t": "53:37",
        "kind": "gol",
        "us": true,
        "who": "Varga Attila",
        "num": 90,
        "score": [
          7,
          6
        ],
        "a": [
          "Visnyei Balázs"
        ]
      },
      {
        "per": "3",
        "t": "57:09",
        "kind": "kiall",
        "us": false,
        "who": "Farkas Gergely",
        "num": 56,
        "min": 2,
        "cause": "szabálytalan test-test elleni játék"
      },
      {
        "per": "3",
        "t": "57:49",
        "kind": "gol",
        "us": false,
        "who": "László Zoltán",
        "num": 9,
        "score": [
          7,
          7
        ],
        "a": [
          "Kern Ádám"
        ],
        "adv": "-1"
      },
      {
        "per": "3",
        "t": "59:26",
        "kind": "gol",
        "us": true,
        "who": "Schmidt Zsolt",
        "num": 91,
        "score": [
          8,
          7
        ],
        "a": [
          "Hadnagy Csongor"
        ],
        "gwg": true
      }
    ]
  },
  {
    "id": 88419,
    "date": "2026-11-22",
    "league": "ob4c",
    "opponent": "Kohász",
    "home": true,
    "us": 4,
    "them": 0,
    "skaters": {
      "Fischer Zsolt": {
        "g": 1,
        "a": 0,
        "pim": 0,
        "pm": 1
      },
      "Maszat": {
        "g": 0,
        "a": 1,
        "pim": 0,
        "pm": 1
      },
      "Varga Attila": {
        "g": 0,
        "a": 2,
        "pim": 2,
        "pm": 2
      },
      "Schmidt Zsolt": {
        "g": 0,
        "a": 3,
        "pim": 2,
        "pm": 3
      },
      "Visnyei Balázs": {
        "g": 2,
        "a": 1,
        "pim": 0,
        "pm": 3
      },
      "Katonka Péter": {
        "g": 0,
        "a": 0,
        "pim": 2,
        "pm": 0
      },
      "Pintér Mátyás": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Hadnagy Csongor": {
        "g": 0,
        "a": 0,
        "pim": 4,
        "pm": 0
      },
      "Nagy Dorina": {
        "g": 0,
        "a": 0,
        "pim": 4,
        "pm": 0
      },
      "Tobik János": {
        "g": 0,
        "a": 0,
        "pim": 2,
        "pm": 0
      },
      "Patay Péter": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Csobaji Gáspár Áron": {
        "g": 0,
        "a": 0,
        "pim": 2,
        "pm": 0
      },
      "László Zoltán": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Kovács Péter": {
        "g": 1,
        "a": 0,
        "pim": 0,
        "pm": 1
      },
      "Kövesi Áron Péter": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      }
    },
    "goalies": {
      "Kövesi Áron Péter": {
        "ga": 0,
        "min": 60,
        "sv": 26,
        "w": true
      }
    },
    "periods": [
      {
        "p": "1",
        "us": 2,
        "them": 0
      },
      {
        "p": "2",
        "us": 0,
        "them": 0
      },
      {
        "p": "3",
        "us": 2,
        "them": 0
      }
    ],
    "shots": {
      "us": [
        16,
        17,
        9
      ],
      "them": [
        6,
        8,
        12
      ]
    },
    "pp": {
      "n": 5,
      "g": 0,
      "t": 509
    },
    "pk": {
      "n": 7,
      "ga": 0,
      "t": 712
    },
    "oppGk": {
      "sv": 38,
      "ga": 4
    },
    "lines": [
      {
        "row": "gk",
        "players": [
          {
            "pos": "gk",
            "nick": "Kövesi Áron Péter",
            "num": 1,
            "pic": "https://ivr-api.icehockey.hu/storage/media/118050/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "1",
        "players": [
          {
            "pos": "ld",
            "nick": "Fischer Zsolt",
            "num": 2,
            "cap": "C",
            "pic": "https://ivr-api.icehockey.hu/storage/media/98508/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Maszat",
            "num": 44,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147742/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "Varga Attila",
            "num": 90,
            "pic": "https://ivr-api.icehockey.hu/storage/media/97893/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Schmidt Zsolt",
            "num": 91,
            "pic": "https://ivr-api.icehockey.hu/storage/media/96656/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "Visnyei Balázs",
            "num": 38,
            "pic": "https://ivr-api.icehockey.hu/storage/media/95029/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "2",
        "players": [
          {
            "pos": "ld",
            "nick": "Katonka Péter",
            "num": 88,
            "pic": "https://ivr-api.icehockey.hu/storage/media/92962/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Pintér Mátyás",
            "num": 95,
            "pic": "https://ivr-api.icehockey.hu/storage/media/115741/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "Hadnagy Csongor",
            "num": 76,
            "cap": "A",
            "pic": "https://ivr-api.icehockey.hu/storage/media/97892/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Nagy Dorina",
            "num": 6,
            "pic": "https://ivr-api.icehockey.hu/storage/media/102873/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "Tobik János",
            "num": 5,
            "pic": "https://ivr-api.icehockey.hu/storage/media/100006/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "3",
        "players": [
          {
            "pos": "ld",
            "nick": "Patay Péter",
            "num": 74,
            "pic": "https://ivr-api.icehockey.hu/storage/media/87016/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Csobaji Gáspár Áron",
            "num": 63,
            "pic": "https://ivr-api.icehockey.hu/storage/media/95050/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "László Zoltán",
            "num": 14,
            "pic": "https://ivr-api.icehockey.hu/storage/media/86713/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Kovács Péter",
            "num": 31,
            "cap": "A",
            "pic": "https://ivr-api.icehockey.hu/storage/media/81767/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      }
    ],
    "events": [
      {
        "per": "1",
        "t": "06:49",
        "kind": "kiall",
        "us": true,
        "who": "Schmidt Zsolt",
        "num": 91,
        "min": 2,
        "cause": "akasztás"
      },
      {
        "per": "1",
        "t": "10:16",
        "kind": "gol",
        "us": true,
        "who": "Visnyei Balázs",
        "num": 38,
        "score": [
          1,
          0
        ],
        "a": [
          "Varga Attila",
          "Schmidt Zsolt"
        ],
        "gwg": true
      },
      {
        "per": "1",
        "t": "13:37",
        "kind": "kiall",
        "us": true,
        "who": "Nagy Dorina",
        "num": 6,
        "min": 2,
        "cause": "keresztbe tartott bot"
      },
      {
        "per": "1",
        "t": "13:37",
        "kind": "kiall",
        "us": false,
        "who": "Érsek Dávid",
        "num": 21,
        "min": 2,
        "cause": "keresztbe tartott bot"
      },
      {
        "per": "1",
        "t": "15:09",
        "kind": "gol",
        "us": true,
        "who": "Fischer Zsolt",
        "num": 2,
        "score": [
          2,
          0
        ],
        "a": [
          "Visnyei Balázs",
          "Schmidt Zsolt"
        ]
      },
      {
        "per": "1",
        "t": "15:30",
        "kind": "kiall",
        "us": true,
        "who": "Hadnagy Csongor",
        "num": 76,
        "min": 2,
        "cause": "gáncsolás"
      },
      {
        "per": "2",
        "t": "20:49",
        "kind": "kiall",
        "us": false,
        "who": "",
        "min": 2
      },
      {
        "per": "2",
        "t": "22:55",
        "kind": "kiall",
        "us": false,
        "who": "Juhász Ferenc Hunor",
        "num": 5,
        "min": 2,
        "cause": "akasztás"
      },
      {
        "per": "2",
        "t": "34:38",
        "kind": "kiall",
        "us": true,
        "who": "Nagy Dorina",
        "num": 6,
        "min": 2,
        "cause": "szabálytalan test-test elleni játék"
      },
      {
        "per": "3",
        "t": "40:55",
        "kind": "gol",
        "us": true,
        "who": "Visnyei Balázs",
        "num": 38,
        "score": [
          3,
          0
        ],
        "a": [
          "Schmidt Zsolt",
          "Varga Attila"
        ]
      },
      {
        "per": "3",
        "t": "41:30",
        "kind": "kiall",
        "us": true,
        "who": "Tobik János",
        "num": 5,
        "min": 2,
        "cause": "gáncsolás"
      },
      {
        "per": "3",
        "t": "42:12",
        "kind": "kiall",
        "us": true,
        "who": "Hadnagy Csongor",
        "num": 76,
        "min": 2,
        "cause": "gáncsolás"
      },
      {
        "per": "3",
        "t": "42:41",
        "kind": "kiall",
        "us": false,
        "who": "Juhász József Bence",
        "num": 40,
        "min": 2,
        "cause": "palánkra lökés"
      },
      {
        "per": "3",
        "t": "45:05",
        "kind": "gol",
        "us": true,
        "who": "Kovács Péter",
        "num": 31,
        "score": [
          4,
          0
        ],
        "a": [
          "Maszat"
        ]
      },
      {
        "per": "3",
        "t": "48:11",
        "kind": "kiall",
        "us": true,
        "who": "Katonka Péter",
        "num": 88,
        "min": 2
      },
      {
        "per": "3",
        "t": "50:03",
        "kind": "kiall",
        "us": true,
        "who": "Csobaji Gáspár Áron",
        "num": 63,
        "min": 2,
        "cause": "gáncsolás"
      },
      {
        "per": "3",
        "t": "54:05",
        "kind": "kiall",
        "us": false,
        "who": "Madarász Milán",
        "num": 2,
        "min": 2,
        "cause": "játék késleltetése"
      },
      {
        "per": "3",
        "t": "57:33",
        "kind": "kiall",
        "us": false,
        "who": "Juhász Ferenc Hunor",
        "num": 5,
        "min": 2,
        "cause": "akasztás"
      },
      {
        "per": "3",
        "t": "59:15",
        "kind": "kiall",
        "us": true,
        "who": "Varga Attila",
        "num": 90,
        "min": 2,
        "cause": "durvaság"
      },
      {
        "per": "3",
        "t": "59:15",
        "kind": "kiall",
        "us": false,
        "who": "Fülöp Zoltán Endre",
        "num": 86,
        "min": 2,
        "cause": "durvaság"
      },
      {
        "per": "3",
        "t": "60:00",
        "kind": "kiall",
        "us": true,
        "who": "Kövesi Áron Péter",
        "num": 1,
        "min": 2
      }
    ]
  },
  {
    "id": 88478,
    "date": "2026-11-22",
    "league": "ob4d",
    "opponent": "ESMTK Jégpárducok B",
    "home": false,
    "us": 3,
    "them": 6,
    "skaters": {
      "Hópehely": {
        "g": 1,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Buborék": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Kis Balázs": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Kinda Csaba": {
        "g": 0,
        "a": 1,
        "pim": 2,
        "pm": 0
      },
      "KristályPatkó": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Mádi Tamás": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Gévai Ádám": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Szikrácska": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Pöttömke": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Incze Péter": {
        "g": 2,
        "a": 0,
        "pim": 0,
        "pm": 2
      },
      "Küzdy László": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Vajda Krisztián": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Mályvacukor": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Fecske": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Villámpatkó": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Visnyei-Beron Cecilia": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Tóth Dávid": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Baróta Gábor": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      }
    },
    "goalies": {
      "Baróta Gábor": {
        "ga": 6,
        "min": 60,
        "sv": 27
      }
    },
    "periods": [
      {
        "p": "1",
        "us": 1,
        "them": 1
      },
      {
        "p": "2",
        "us": 1,
        "them": 3
      },
      {
        "p": "3",
        "us": 1,
        "them": 2
      }
    ],
    "shots": {
      "us": [
        7,
        7,
        8
      ],
      "them": [
        16,
        6,
        11
      ]
    },
    "pp": {
      "n": 4,
      "g": 1,
      "t": 384
    },
    "pk": {
      "n": 1,
      "ga": 1,
      "t": 3
    },
    "oppGk": {
      "sv": 19,
      "ga": 3
    },
    "lines": [
      {
        "row": "gk",
        "players": [
          {
            "pos": "gk",
            "nick": "Baróta Gábor",
            "num": 39,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147875/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "1",
        "players": [
          {
            "pos": "ld",
            "nick": "Hópehely",
            "num": 20,
            "cap": "A",
            "pic": "https://ivr-api.icehockey.hu/storage/media/98447/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Buborék",
            "num": 81,
            "pic": "https://ivr-api.icehockey.hu/storage/media/101448/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "Kis Balázs",
            "num": 2,
            "pic": "https://ivr-api.icehockey.hu/storage/media/117560/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Kinda Csaba",
            "num": 23,
            "pic": "https://ivr-api.icehockey.hu/storage/media/97395/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "KristályPatkó",
            "num": 87,
            "pic": "https://ivr-api.icehockey.hu/storage/media/148033/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "2",
        "players": [
          {
            "pos": "ld",
            "nick": "Mádi Tamás",
            "num": 1,
            "cap": "A",
            "pic": "https://ivr-api.icehockey.hu/storage/media/97889/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Gévai Ádám",
            "num": 6,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147811/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "Szikrácska",
            "num": 31,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147724/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Pöttömke",
            "num": 9,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147743/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "Incze Péter",
            "num": 28,
            "pic": "https://ivr-api.icehockey.hu/storage/media/81396/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "3",
        "players": [
          {
            "pos": "ld",
            "nick": "Küzdy László",
            "num": 77,
            "pic": "https://ivr-api.icehockey.hu/storage/media/82169/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Vajda Krisztián",
            "num": 16,
            "pic": "https://ivr-api.icehockey.hu/storage/media/95307/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "Mályvacukor",
            "num": 67,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147789/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Fecske",
            "num": 14,
            "cap": "C",
            "pic": "https://ivr-api.icehockey.hu/storage/media/147799/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "Villámpatkó",
            "num": 10,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147771/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "4",
        "players": [
          {
            "pos": "lw",
            "nick": "Visnyei-Beron Cecilia",
            "num": 72,
            "pic": "https://ivr-api.icehockey.hu/storage/media/161693/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Tóth Dávid",
            "num": 86,
            "pic": "https://ivr-api.icehockey.hu/storage/media/149995/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      }
    ],
    "events": [
      {
        "per": "1",
        "t": "01:08",
        "kind": "gol",
        "us": false,
        "who": "Csibi Attila",
        "num": 34,
        "score": [
          0,
          1
        ],
        "a": [
          "Bonhardt Tibor"
        ]
      },
      {
        "per": "1",
        "t": "10:01",
        "kind": "gol",
        "us": true,
        "who": "Incze Péter",
        "num": 28,
        "score": [
          1,
          1
        ]
      },
      {
        "per": "1",
        "t": "11:36",
        "kind": "kiall",
        "us": false,
        "who": "Csókás Richárd László",
        "num": 64,
        "min": 2,
        "cause": "gáncsolás"
      },
      {
        "per": "2",
        "t": "22:17",
        "kind": "kiall",
        "us": true,
        "who": "Kinda Csaba",
        "num": 23,
        "min": 2,
        "cause": "szabálytalan test-test elleni játék"
      },
      {
        "per": "2",
        "t": "22:20",
        "kind": "gol",
        "us": false,
        "who": "Kokán Bálint",
        "num": 94,
        "score": [
          1,
          2
        ],
        "a": [
          "Mihalecz Dávid"
        ],
        "adv": "+1"
      },
      {
        "per": "2",
        "t": "27:41",
        "kind": "kiall",
        "us": false,
        "who": "Kokán Bálint",
        "num": 94,
        "min": 2,
        "cause": "szabálytalan test-test elleni játék"
      },
      {
        "per": "2",
        "t": "28:05",
        "kind": "gol",
        "us": true,
        "who": "Hópehely",
        "num": 20,
        "score": [
          2,
          2
        ],
        "a": [
          "Kinda Csaba"
        ],
        "adv": "+1"
      },
      {
        "per": "2",
        "t": "30:53",
        "kind": "gol",
        "us": false,
        "who": "Szoboszlai Dániel Zoltán",
        "num": 17,
        "score": [
          2,
          3
        ],
        "a": [
          "Erőss Gábor"
        ]
      },
      {
        "per": "2",
        "t": "34:10",
        "kind": "kiall",
        "us": false,
        "who": "Vas Lóránt",
        "num": 12,
        "min": 2,
        "cause": "keresztbe tartott bot"
      },
      {
        "per": "2",
        "t": "37:04",
        "kind": "gol",
        "us": false,
        "who": "Kokán Mihály",
        "num": 38,
        "score": [
          2,
          4
        ],
        "gwg": true
      },
      {
        "per": "2",
        "t": "39:00",
        "kind": "kiall",
        "us": false,
        "who": "Csókás Richárd László",
        "num": 64,
        "min": 2,
        "cause": "visszatartás"
      },
      {
        "per": "3",
        "t": "44:50",
        "kind": "gol",
        "us": false,
        "who": "Kokán Bálint",
        "num": 94,
        "score": [
          2,
          5
        ],
        "a": [
          "Mihalecz Dávid",
          "Kokán Mihály"
        ]
      },
      {
        "per": "3",
        "t": "52:04",
        "kind": "gol",
        "us": false,
        "who": "Kokán Bálint",
        "num": 94,
        "score": [
          2,
          6
        ]
      },
      {
        "per": "3",
        "t": "54:50",
        "kind": "gol",
        "us": true,
        "who": "Incze Péter",
        "num": 28,
        "score": [
          3,
          6
        ]
      }
    ]
  },
  {
    "id": 88424,
    "date": "2026-11-29",
    "league": "ob4c",
    "opponent": "Újpesti Ragadozók",
    "home": true,
    "us": 13,
    "them": 2,
    "skaters": {
      "Fischer Zsolt": {
        "g": 0,
        "a": 3,
        "pim": 0,
        "pm": 3
      },
      "Csobaji Gáspár Áron": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Varga Attila": {
        "g": 1,
        "a": 2,
        "pim": 0,
        "pm": 4
      },
      "Schmidt Zsolt": {
        "g": 4,
        "a": 4,
        "pim": 0,
        "pm": 8
      },
      "Visnyei Balázs": {
        "g": 3,
        "a": 1,
        "pim": 0,
        "pm": 4
      },
      "Pintér Mátyás": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Katonka Péter": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Hadnagy Csongor": {
        "g": 1,
        "a": 1,
        "pim": 0,
        "pm": 1
      },
      "Nagy Dorina": {
        "g": 0,
        "a": 2,
        "pim": 0,
        "pm": 2
      },
      "Tobik János": {
        "g": 2,
        "a": 0,
        "pim": 0,
        "pm": 2
      },
      "Patay Péter": {
        "g": 1,
        "a": 0,
        "pim": 0,
        "pm": 1
      },
      "Wilhelm Viktor": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "László Zoltán": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Kovács Péter": {
        "g": 1,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Maszat": {
        "g": 0,
        "a": 1,
        "pim": 0,
        "pm": 0
      },
      "KristályPatkó": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Kövesi Áron Péter": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      }
    },
    "goalies": {
      "Kövesi Áron Péter": {
        "ga": 2,
        "min": 60,
        "sv": 18,
        "w": true
      }
    },
    "periods": [
      {
        "p": "1",
        "us": 3,
        "them": 0
      },
      {
        "p": "2",
        "us": 6,
        "them": 1
      },
      {
        "p": "3",
        "us": 4,
        "them": 1
      }
    ],
    "shots": {
      "us": [
        19,
        23,
        11
      ],
      "them": [
        3,
        9,
        8
      ]
    },
    "pp": {
      "n": 2,
      "g": 2,
      "t": 51
    },
    "pk": {
      "n": 0,
      "ga": 0,
      "t": 0
    },
    "oppGk": {
      "sv": 40,
      "ga": 13
    },
    "lines": [
      {
        "row": "gk",
        "players": [
          {
            "pos": "gk",
            "nick": "Kövesi Áron Péter",
            "num": 1,
            "pic": "https://ivr-api.icehockey.hu/storage/media/118050/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "1",
        "players": [
          {
            "pos": "ld",
            "nick": "Fischer Zsolt",
            "num": 2,
            "cap": "C",
            "pic": "https://ivr-api.icehockey.hu/storage/media/98508/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Csobaji Gáspár Áron",
            "num": 63,
            "pic": "https://ivr-api.icehockey.hu/storage/media/95050/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "Varga Attila",
            "num": 90,
            "pic": "https://ivr-api.icehockey.hu/storage/media/97893/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Schmidt Zsolt",
            "num": 91,
            "pic": "https://ivr-api.icehockey.hu/storage/media/96656/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "Visnyei Balázs",
            "num": 38,
            "pic": "https://ivr-api.icehockey.hu/storage/media/95029/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "2",
        "players": [
          {
            "pos": "ld",
            "nick": "Pintér Mátyás",
            "num": 95,
            "pic": "https://ivr-api.icehockey.hu/storage/media/115741/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Katonka Péter",
            "num": 88,
            "pic": "https://ivr-api.icehockey.hu/storage/media/92962/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "Hadnagy Csongor",
            "num": 76,
            "cap": "A",
            "pic": "https://ivr-api.icehockey.hu/storage/media/97892/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Nagy Dorina",
            "num": 6,
            "pic": "https://ivr-api.icehockey.hu/storage/media/102873/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "Tobik János",
            "num": 5,
            "pic": "https://ivr-api.icehockey.hu/storage/media/100006/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "3",
        "players": [
          {
            "pos": "ld",
            "nick": "Patay Péter",
            "num": 74,
            "pic": "https://ivr-api.icehockey.hu/storage/media/87016/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Wilhelm Viktor",
            "num": 98,
            "pic": "https://ivr-api.icehockey.hu/storage/media/97180/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "László Zoltán",
            "num": 14,
            "pic": "https://ivr-api.icehockey.hu/storage/media/86713/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Kovács Péter",
            "num": 31,
            "cap": "A",
            "pic": "https://ivr-api.icehockey.hu/storage/media/81767/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "Maszat",
            "num": 44,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147742/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "4",
        "players": [
          {
            "pos": "lw",
            "nick": "KristályPatkó",
            "num": 87,
            "pic": "https://ivr-api.icehockey.hu/storage/media/148033/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      }
    ],
    "events": [
      {
        "per": "1",
        "t": "00:39",
        "kind": "gol",
        "us": true,
        "who": "Visnyei Balázs",
        "num": 38,
        "score": [
          1,
          0
        ],
        "a": [
          "Schmidt Zsolt"
        ]
      },
      {
        "per": "1",
        "t": "07:40",
        "kind": "gol",
        "us": true,
        "who": "Varga Attila",
        "num": 90,
        "score": [
          2,
          0
        ],
        "a": [
          "Schmidt Zsolt"
        ]
      },
      {
        "per": "1",
        "t": "15:56",
        "kind": "gol",
        "us": true,
        "who": "Schmidt Zsolt",
        "num": 91,
        "score": [
          3,
          0
        ],
        "a": [
          "Visnyei Balázs"
        ],
        "gwg": true
      },
      {
        "per": "2",
        "t": "20:48",
        "kind": "gol",
        "us": true,
        "who": "Visnyei Balázs",
        "num": 38,
        "score": [
          4,
          0
        ],
        "a": [
          "Fischer Zsolt",
          "Schmidt Zsolt"
        ]
      },
      {
        "per": "2",
        "t": "24:36",
        "kind": "gol",
        "us": true,
        "who": "Schmidt Zsolt",
        "num": 91,
        "score": [
          5,
          0
        ],
        "a": [
          "Fischer Zsolt"
        ]
      },
      {
        "per": "2",
        "t": "25:23",
        "kind": "gol",
        "us": true,
        "who": "Tobik János",
        "num": 5,
        "score": [
          6,
          0
        ],
        "a": [
          "Nagy Dorina",
          "Fischer Zsolt"
        ]
      },
      {
        "per": "2",
        "t": "25:23",
        "kind": "kiall",
        "us": false,
        "who": "Tarcsay Balázs",
        "num": 35,
        "min": 2,
        "cause": "szabálytalan test-test elleni játék"
      },
      {
        "per": "2",
        "t": "34:11",
        "kind": "gol",
        "us": true,
        "who": "Schmidt Zsolt",
        "num": 91,
        "score": [
          7,
          0
        ]
      },
      {
        "per": "2",
        "t": "37:27",
        "kind": "gol",
        "us": true,
        "who": "Visnyei Balázs",
        "num": 38,
        "score": [
          8,
          0
        ],
        "a": [
          "Schmidt Zsolt",
          "Varga Attila"
        ]
      },
      {
        "per": "2",
        "t": "38:35",
        "kind": "gol",
        "us": false,
        "who": "Szász Tibor",
        "num": 81,
        "score": [
          8,
          1
        ],
        "a": [
          "Mozsár Péter"
        ]
      },
      {
        "per": "2",
        "t": "39:26",
        "kind": "gol",
        "us": true,
        "who": "Patay Péter",
        "num": 74,
        "score": [
          9,
          1
        ]
      },
      {
        "per": "3",
        "t": "40:56",
        "kind": "kiall",
        "us": false,
        "who": "Jákim Tibor",
        "num": 10,
        "min": 2,
        "cause": "gáncsolás"
      },
      {
        "per": "3",
        "t": "41:24",
        "kind": "gol",
        "us": true,
        "who": "Hadnagy Csongor",
        "num": 76,
        "score": [
          10,
          1
        ],
        "adv": "+1"
      },
      {
        "per": "3",
        "t": "43:57",
        "kind": "gol",
        "us": false,
        "who": "Mozsár Péter",
        "num": 25,
        "score": [
          10,
          2
        ],
        "a": [
          "Jákim Tibor"
        ]
      },
      {
        "per": "3",
        "t": "48:34",
        "kind": "gol",
        "us": true,
        "who": "Schmidt Zsolt",
        "num": 91,
        "score": [
          11,
          2
        ],
        "a": [
          "Varga Attila"
        ]
      },
      {
        "per": "3",
        "t": "53:19",
        "kind": "kiall",
        "us": false,
        "who": "Reisz Péter",
        "num": 30,
        "min": 2,
        "cause": "gáncsolás"
      },
      {
        "per": "3",
        "t": "53:42",
        "kind": "gol",
        "us": true,
        "who": "Kovács Péter",
        "num": 31,
        "score": [
          12,
          2
        ],
        "a": [
          "Maszat"
        ],
        "adv": "+1"
      },
      {
        "per": "3",
        "t": "56:45",
        "kind": "gol",
        "us": true,
        "who": "Tobik János",
        "num": 5,
        "score": [
          13,
          2
        ],
        "a": [
          "Hadnagy Csongor",
          "Nagy Dorina"
        ]
      }
    ]
  },
  {
    "id": 88426,
    "date": "2026-12-12",
    "league": "ob4c",
    "opponent": "Lehel HC Amatőr",
    "home": false,
    "us": 3,
    "them": 1,
    "skaters": {
      "Fischer Zsolt": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Buborék": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Visnyei Balázs": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Schmidt Zsolt": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Varga Attila": {
        "g": 0,
        "a": 0,
        "pim": 2,
        "pm": 0
      },
      "Katonka Péter": {
        "g": 0,
        "a": 1,
        "pim": 0,
        "pm": 1
      },
      "Pintér Mátyás": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Hadnagy Csongor": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Nagy Dorina": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Tobik János": {
        "g": 1,
        "a": 0,
        "pim": 0,
        "pm": 1
      },
      "Wilhelm Viktor": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Maszat": {
        "g": 0,
        "a": 1,
        "pim": 0,
        "pm": 1
      },
      "László Zoltán": {
        "g": 0,
        "a": 1,
        "pim": 0,
        "pm": 1
      },
      "Szikrácska": {
        "g": 2,
        "a": 0,
        "pim": 0,
        "pm": 1
      },
      "KristályPatkó": {
        "g": 0,
        "a": 1,
        "pim": 0,
        "pm": 0
      },
      "Kövesi Áron Péter": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      }
    },
    "goalies": {
      "Kövesi Áron Péter": {
        "ga": 1,
        "min": 60,
        "sv": 19,
        "w": true
      }
    },
    "periods": [
      {
        "p": "1",
        "us": 2,
        "them": 1
      },
      {
        "p": "2",
        "us": 1,
        "them": 0
      },
      {
        "p": "3",
        "us": 0,
        "them": 0
      }
    ],
    "shots": {
      "us": [
        12,
        9,
        16
      ],
      "them": [
        5,
        10,
        5
      ]
    },
    "pp": {
      "n": 6,
      "g": 1,
      "t": 469
    },
    "pk": {
      "n": 0,
      "ga": 0,
      "t": 0
    },
    "oppGk": {
      "sv": 34,
      "ga": 3
    },
    "lines": [
      {
        "row": "gk",
        "players": [
          {
            "pos": "gk",
            "nick": "Kövesi Áron Péter",
            "num": 1,
            "pic": "https://ivr-api.icehockey.hu/storage/media/118050/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "1",
        "players": [
          {
            "pos": "ld",
            "nick": "Fischer Zsolt",
            "num": 2,
            "cap": "C",
            "pic": "https://ivr-api.icehockey.hu/storage/media/98508/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Buborék",
            "num": 81,
            "pic": "https://ivr-api.icehockey.hu/storage/media/101448/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "Visnyei Balázs",
            "num": 38,
            "cap": "A",
            "pic": "https://ivr-api.icehockey.hu/storage/media/95029/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Schmidt Zsolt",
            "num": 91,
            "pic": "https://ivr-api.icehockey.hu/storage/media/96656/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "Varga Attila",
            "num": 90,
            "pic": "https://ivr-api.icehockey.hu/storage/media/97893/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "2",
        "players": [
          {
            "pos": "ld",
            "nick": "Katonka Péter",
            "num": 88,
            "pic": "https://ivr-api.icehockey.hu/storage/media/92962/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Pintér Mátyás",
            "num": 95,
            "pic": "https://ivr-api.icehockey.hu/storage/media/115741/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "Hadnagy Csongor",
            "num": 76,
            "cap": "A",
            "pic": "https://ivr-api.icehockey.hu/storage/media/97892/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Nagy Dorina",
            "num": 6,
            "pic": "https://ivr-api.icehockey.hu/storage/media/102873/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "Tobik János",
            "num": 5,
            "pic": "https://ivr-api.icehockey.hu/storage/media/100006/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "3",
        "players": [
          {
            "pos": "ld",
            "nick": "Wilhelm Viktor",
            "num": 98,
            "pic": "https://ivr-api.icehockey.hu/storage/media/97180/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Maszat",
            "num": 44,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147742/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "László Zoltán",
            "num": 14,
            "pic": "https://ivr-api.icehockey.hu/storage/media/86713/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Szikrácska",
            "num": 40,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147724/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "KristályPatkó",
            "num": 87,
            "pic": "https://ivr-api.icehockey.hu/storage/media/148033/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      }
    ],
    "events": [
      {
        "per": "1",
        "t": "07:38",
        "kind": "gol",
        "us": false,
        "who": "Gulyás János",
        "num": 34,
        "score": [
          0,
          1
        ],
        "a": [
          "Barta Péter"
        ]
      },
      {
        "per": "1",
        "t": "15:56",
        "kind": "gol",
        "us": true,
        "who": "Tobik János",
        "num": 5,
        "score": [
          1,
          1
        ],
        "a": [
          "Katonka Péter"
        ]
      },
      {
        "per": "1",
        "t": "16:11",
        "kind": "kiall",
        "us": false,
        "who": "Krasnyánszki István",
        "num": 10,
        "min": 2
      },
      {
        "per": "1",
        "t": "17:42",
        "kind": "gol",
        "us": true,
        "who": "Szikrácska",
        "num": 40,
        "score": [
          2,
          1
        ],
        "a": [
          "KristályPatkó"
        ],
        "adv": "+1",
        "gwg": true
      },
      {
        "per": "2",
        "t": "27:03",
        "kind": "kiall",
        "us": false,
        "who": "Esztrenga-Horváth László",
        "num": 17,
        "min": 2,
        "cause": "gáncsolás"
      },
      {
        "per": "2",
        "t": "35:02",
        "kind": "gol",
        "us": true,
        "who": "Szikrácska",
        "num": 40,
        "score": [
          3,
          1
        ],
        "a": [
          "László Zoltán",
          "Maszat"
        ]
      },
      {
        "per": "2",
        "t": "37:41",
        "kind": "kiall",
        "us": false,
        "who": "Gulyás János",
        "num": 34,
        "min": 2,
        "cause": "játék késleltetése"
      },
      {
        "per": "2",
        "t": "37:41",
        "kind": "kiall",
        "us": true,
        "who": "Varga Attila",
        "num": 90,
        "min": 2,
        "cause": "durvaság"
      },
      {
        "per": "3",
        "t": "48:36",
        "kind": "kiall",
        "us": false,
        "who": "Rácz Róbert",
        "num": 87,
        "min": 2,
        "cause": "gáncsolás"
      },
      {
        "per": "3",
        "t": "56:20",
        "kind": "kiall",
        "us": false,
        "who": "Borics Zsolt",
        "num": 79,
        "min": 2
      },
      {
        "per": "3",
        "t": "59:42",
        "kind": "kiall",
        "us": false,
        "who": "Krasnyánszki István",
        "num": 10,
        "min": 2
      },
      {
        "per": "3",
        "t": "59:42",
        "kind": "kiall",
        "us": false,
        "who": "Varga Milán",
        "num": 33,
        "min": 2,
        "cause": "szabálytalan test-test elleni játék"
      }
    ]
  },
  {
    "id": 88486,
    "date": "2026-12-19",
    "league": "ob4d",
    "opponent": "Korongozoo VALOR",
    "home": true,
    "us": 6,
    "them": 3,
    "skaters": {
      "Hópehely": {
        "g": 0,
        "a": 1,
        "pim": 0,
        "pm": 1
      },
      "Buborék": {
        "g": 0,
        "a": 1,
        "pim": 0,
        "pm": 1
      },
      "Szikrácska": {
        "g": 0,
        "a": 2,
        "pim": 0,
        "pm": 2
      },
      "Pöttömke": {
        "g": 2,
        "a": 0,
        "pim": 2,
        "pm": 2
      },
      "Incze Péter": {
        "g": 2,
        "a": 0,
        "pim": 0,
        "pm": 1
      },
      "Patkószörny": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Vajda Krisztián": {
        "g": 1,
        "a": 0,
        "pim": 0,
        "pm": 1
      },
      "Fiala Liliána": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Tóth Dávid": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Kinda Csaba": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Mádi Tamás": {
        "g": 0,
        "a": 1,
        "pim": 0,
        "pm": 1
      },
      "Küzdy László": {
        "g": 0,
        "a": 1,
        "pim": 2,
        "pm": 1
      },
      "Villámpatkó": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Fecske": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Visnyei-Beron Cecilia": {
        "g": 0,
        "a": 0,
        "pim": 2,
        "pm": 0
      },
      "László Martin": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Pitypang": {
        "g": 0,
        "a": 0,
        "pim": 2,
        "pm": 0
      },
      "Kis Balázs": {
        "g": 1,
        "a": 0,
        "pim": 0,
        "pm": 1
      },
      "Baróta Gábor": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      },
      "Navrátil Zdenek": {
        "g": 0,
        "a": 0,
        "pim": 0,
        "pm": 0
      }
    },
    "goalies": {
      "Baróta Gábor": {
        "ga": 3,
        "min": 60,
        "sv": 21,
        "w": true
      }
    },
    "periods": [
      {
        "p": "1",
        "us": 0,
        "them": 0
      },
      {
        "p": "2",
        "us": 3,
        "them": 2
      },
      {
        "p": "3",
        "us": 3,
        "them": 1
      }
    ],
    "shots": {
      "us": [
        15,
        18,
        15
      ],
      "them": [
        6,
        8,
        10
      ]
    },
    "pp": {
      "n": 3,
      "g": 1,
      "t": 167
    },
    "pk": {
      "n": 4,
      "ga": 0,
      "t": 372
    },
    "oppGk": {
      "sv": 42,
      "ga": 6
    },
    "lines": [
      {
        "row": "gk",
        "players": [
          {
            "pos": "gk",
            "nick": "Baróta Gábor",
            "num": 39,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147875/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "gk",
            "nick": "Navrátil Zdenek",
            "num": 99,
            "pic": "https://ivr-api.icehockey.hu/storage/media/103164/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "1",
        "players": [
          {
            "pos": "ld",
            "nick": "Hópehely",
            "num": 20,
            "cap": "A",
            "pic": "https://ivr-api.icehockey.hu/storage/media/98447/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Buborék",
            "num": 81,
            "pic": "https://ivr-api.icehockey.hu/storage/media/101448/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "Szikrácska",
            "num": 31,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147724/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Pöttömke",
            "num": 9,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147743/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "Incze Péter",
            "num": 28,
            "pic": "https://ivr-api.icehockey.hu/storage/media/81396/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "2",
        "players": [
          {
            "pos": "ld",
            "nick": "Patkószörny",
            "num": 13,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147767/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Vajda Krisztián",
            "num": 16,
            "pic": "https://ivr-api.icehockey.hu/storage/media/95307/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "Fiala Liliána",
            "num": 66,
            "pic": "https://ivr-api.icehockey.hu/storage/media/161709/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Tóth Dávid",
            "num": 86,
            "pic": "https://ivr-api.icehockey.hu/storage/media/149995/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "Kinda Csaba",
            "num": 55,
            "pic": "https://ivr-api.icehockey.hu/storage/media/97395/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "3",
        "players": [
          {
            "pos": "ld",
            "nick": "Mádi Tamás",
            "num": 1,
            "cap": "A",
            "pic": "https://ivr-api.icehockey.hu/storage/media/97889/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rd",
            "nick": "Küzdy László",
            "num": 77,
            "pic": "https://ivr-api.icehockey.hu/storage/media/82169/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "lw",
            "nick": "Villámpatkó",
            "num": 10,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147771/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Fecske",
            "num": 14,
            "cap": "C",
            "pic": "https://ivr-api.icehockey.hu/storage/media/147799/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "Visnyei-Beron Cecilia",
            "num": 72,
            "pic": "https://ivr-api.icehockey.hu/storage/media/161693/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      },
      {
        "row": "4",
        "players": [
          {
            "pos": "lw",
            "nick": "László Martin",
            "num": 7,
            "pic": "https://ivr-api.icehockey.hu/storage/media/148034/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "c",
            "nick": "Pitypang",
            "num": 15,
            "pic": "https://ivr-api.icehockey.hu/storage/media/147463/conversions/profile_photo-thumb-cropped.png"
          },
          {
            "pos": "rw",
            "nick": "Kis Balázs",
            "num": 2,
            "pic": "https://ivr-api.icehockey.hu/storage/media/117560/conversions/profile_photo-thumb-cropped.png"
          }
        ]
      }
    ],
    "events": [
      {
        "per": "1",
        "t": "04:04",
        "kind": "kiall",
        "us": true,
        "who": "Pitypang",
        "num": 15,
        "min": 2,
        "cause": "gáncsolás"
      },
      {
        "per": "1",
        "t": "08:09",
        "kind": "kiall",
        "us": false,
        "who": "Csepregi Attila Antal",
        "num": 97,
        "min": 2,
        "cause": "gáncsolás"
      },
      {
        "per": "1",
        "t": "08:09",
        "kind": "kiall",
        "us": true,
        "who": "Visnyei-Beron Cecilia",
        "num": 72,
        "min": 2,
        "cause": "gáncsolás"
      },
      {
        "per": "2",
        "t": "20:36",
        "kind": "gol",
        "us": true,
        "who": "Pöttömke",
        "num": 9,
        "score": [
          1,
          0
        ],
        "a": [
          "Hópehely",
          "Szikrácska"
        ]
      },
      {
        "per": "2",
        "t": "26:58",
        "kind": "gol",
        "us": false,
        "who": "Sükösd László",
        "num": 55,
        "score": [
          1,
          1
        ],
        "a": [
          "Csepregi Attila Antal"
        ]
      },
      {
        "per": "2",
        "t": "30:06",
        "kind": "gol",
        "us": true,
        "who": "Pöttömke",
        "num": 9,
        "score": [
          2,
          1
        ],
        "a": [
          "Szikrácska"
        ]
      },
      {
        "per": "2",
        "t": "32:27",
        "kind": "gol",
        "us": false,
        "who": "Laub-Molnár Tünde",
        "num": 6,
        "score": [
          2,
          2
        ],
        "a": [
          "Csepregi Attila Antal",
          "György Ivett"
        ]
      },
      {
        "per": "2",
        "t": "36:14",
        "kind": "gol",
        "us": true,
        "who": "Vajda Krisztián",
        "num": 16,
        "score": [
          3,
          2
        ]
      },
      {
        "per": "2",
        "t": "36:57",
        "kind": "kiall",
        "us": true,
        "who": "Küzdy László",
        "num": 77,
        "min": 2,
        "cause": "akasztás"
      },
      {
        "per": "2",
        "t": "37:42",
        "kind": "kiall",
        "us": false,
        "who": "Németh Ferenc",
        "num": 92,
        "min": 2,
        "cause": "visszatartás"
      },
      {
        "per": "2",
        "t": "39:09",
        "kind": "kiall",
        "us": true,
        "who": "",
        "min": 2
      },
      {
        "per": "3",
        "t": "41:55",
        "kind": "kiall",
        "us": false,
        "who": "Portilla Reyes Victor Hugo",
        "num": 36,
        "min": 2,
        "cause": "szabálytalan test-test elleni játék"
      },
      {
        "per": "3",
        "t": "44:37",
        "kind": "kiall",
        "us": true,
        "who": "Pöttömke",
        "num": 9,
        "min": 2,
        "cause": "gáncsolás"
      },
      {
        "per": "3",
        "t": "46:24",
        "kind": "gol",
        "us": true,
        "who": "Kis Balázs",
        "num": 2,
        "score": [
          4,
          2
        ],
        "a": [
          "Mádi Tamás",
          "Küzdy László"
        ],
        "adv": "-1",
        "gwg": true
      },
      {
        "per": "3",
        "t": "47:33",
        "kind": "gol",
        "us": true,
        "who": "Incze Péter",
        "num": 28,
        "score": [
          5,
          2
        ],
        "a": [
          "Buborék"
        ]
      },
      {
        "per": "3",
        "t": "52:05",
        "kind": "gol",
        "us": false,
        "who": "Portilla Reyes Victor Hugo",
        "num": 36,
        "score": [
          5,
          3
        ],
        "a": [
          "Somhegyi Norbert György"
        ]
      },
      {
        "per": "3",
        "t": "57:00",
        "kind": "kiall",
        "us": false,
        "who": "Németh Ferenc",
        "num": 92,
        "min": 2,
        "cause": "gáncsolás"
      },
      {
        "per": "3",
        "t": "57:35",
        "kind": "gol",
        "us": true,
        "who": "Incze Péter",
        "num": 28,
        "score": [
          6,
          3
        ],
        "adv": "+1"
      }
    ]
  }
];

window.LEAGUES_FRISSITVE = "2026-12-28T00:47:09.356Z";
