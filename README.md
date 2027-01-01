# Apprendre Kenshi

**[awizzz.github.io/Kenshi-Tutorial](https://awizzz.github.io/Kenshi-Tutorial/)**

[![Le site : la carte et le sommaire du guide](.github/apercu.png)](https://awizzz.github.io/Kenshi-Tutorial/)

Un guide de [Kenshi](https://lofigames.com/) en français, fait pour débuter :

- dix chapitres courts, du premier départ à la première base
- une carte où l'on touche un point pour voir les ennemis, le sol, et **qui viendra si on bâtit là**
- des tableaux triables : armes, armures, races, prothèses, nourriture, recherches

Les chiffres sortent des fichiers du jeu (version 1.0.68), pas d'un wiki. Chaque nom est donné en français et en anglais, et la recherche comprend aussi la traduction d'origine du jeu.

## Lancer le site chez soi

```
python -m http.server -d docs
```

Puis ouvrir http://localhost:8000.

## Modifier

| Dossier | Contenu |
|---|---|
| `src/guide/` | les chapitres, en Markdown |
| `src/` | page, style, script, données |
| `tools/build.py` | assemble `docs/` à partir de `src/` |
| `tools/extract.py` | relit une installation de Kenshi et refait `src/data.json` |
| `archive/` | l'ancien guide encyclopédique de mars 2026 |

```
pip install -r tools/requirements.txt
python tools/extract.py "C:/Steam/steamapps/common/Kenshi"
python tools/build.py
```

Guide de fan, sans lien avec Lo-Fi Games. Polices Dela Gothic One et Zen Kaku Gothic New, licence OFL.
