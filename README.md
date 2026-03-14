# Kenshi Guide Ultime

> **Statut du document :** Étape 1 terminée - index détaillé uniquement.  
> **Méthode de rédaction :** guide encyclopédique rédigé de manière itérative, partie par partie.  
> **Objectif :** couvrir l'ensemble des mécaniques, systèmes, entités et logiques de `Kenshi` avec les termes exacts du jeu.

---

## Table des grandes parties

| Partie | Titre | Périmètre prévu |
|---|---|---|
| 0 | Cadre du guide | Version de référence, conventions de vocabulaire, méthode de notation des mécaniques |
| 1 | Fondamentaux de `Kenshi` | Structure sandbox, logique d'escouade, temps, vitesse de jeu, sauvegardes, IA générale |
| 2 | Création de personnage | Écran initial, scénarios de départ, effectifs, relations initiales, argent, équipement |
| 3 | Races et morphologies | `Greenlander`, `Scorchlander`, `Shek`, `Hive`, `Skeleton`, variantes, multiplicateurs et restrictions |
| 4 | Attributs, compétences et progression | `Strength`, `Dexterity`, `Toughness`, compétences d'armes, XP, pénalités, multiplicateurs |
| 5 | Santé, blessures et survie | Limbes, KO, saignement, faim, météo, lits, récupération, mort, capture |
| 6 | Combat | Mêlée, défense, blocage, esquive, `Martial Arts`, coups, animations, ciblage, surnombre |
| 7 | Armes, armures et équipement | Catégories d'armes, dégâts `Cut` / `Blunt`, portée, poids, crossbows, munitions, armures |
| 8 | Médecine et robotique | Premiers soins, kits, réparation des `Skeletons`, amputation, prothèses, `Skeleton Repair Bed` |
| 9 | Furtivité, crime et contrôle social | `Stealth`, KO, vol, détection, prison, esclavage, primes, fouille, déguisement |
| 10 | Économie et logistique | Commerce, prix, conteneurs, artisanat marchand, contrebande, minage, transport, caravanes |
| 11 | Recherche et artisanat | `Research Bench`, niveaux technologiques, chaînes de production, raffinement, fabrication |
| 12 | Construction de base et automatisation | Bâtiments, murs, tourelles, énergie, eau, agriculture, IA de jobs, raids, taxes |
| 13 | Monde, régions et exploration | Biomes, cartes de danger, ruines, laboratoires, climat, navigation, cartes mentales |
| 14 | Factions et diplomatie | Factions majeures et mineures, réputation, alliances, hostilité, `World States` |
| 15 | Faune, boss et rencontres spéciales | Créatures, IA animale, prédateurs, chefs uniques, butin, niveau de menace |
| 16 | Stratégies avancées | Entraînement optimal, économie d'escouade, gestion d'outpost, routes de progression |
| 17 | Annexes de référence | Tableaux récapitulatifs, glossaire bilingue, checklists, matrices d'équipement |

---

## Index détaillé

### Partie 0 - Cadre du guide

0.1. Portée encyclopédique du document  
0.2. Version de référence de `Kenshi` utilisée pour la rédaction  
0.3. Conventions d'écriture : termes français + terme anglais officiel entre parenthèses  
0.4. Méthode de présentation des valeurs :
- statistiques exactes
- multiplicateurs raciaux
- modificateurs d'équipement
- conditions d'application
- exceptions connues
0.5. Limites connues :
- différences entre interface et calcul réel
- comportement dépendant de l'IA
- événements conditionnés par le monde
0.6. Légende des tableaux et abréviations

### Partie 1 - Fondamentaux de `Kenshi`

1.1. Nature du jeu : sandbox, RPG d'escouade, survie, city-builder  
1.2. Logique du monde persistant  
1.3. Gestion du temps :
- pause
- vitesses de jeu
- accélération
- calculs hors champ
1.4. Contrôle d'un personnage vs contrôle d'une escouade  
1.5. IA générale des personnages :
- suivi
- assistance
- fuite
- soins
- jobs
1.6. Sauvegardes, chargements et `Import Game`
1.7. Mort, inconscience, capture, emprisonnement, esclavage  
1.8. Système de sélection, d'ordres et de priorités  
1.9. Interface générale :
- panneaux personnage
- inventaire
- statistiques
- cartes
- journal d'événements implicite
1.10. Différence entre possession en ville et possession en outpost  

### Partie 2 - Création de personnage

2.1. Écran de départ et paramétrage initial  
2.2. Scénarios de départ (`Starts`) :
- contenu exact de chaque départ
- nombre de personnages
- relations initiales
- argent de départ (`Cats`)
- équipement de départ
- position de départ
- contraintes uniques
2.3. Sélection du sexe, de l'apparence et des sliders corporels  
2.4. Effets pratiques de la taille et de la morphologie  
2.5. Nommage, personnalisation et lisibilité en escouade  
2.6. Erreurs de début classiques selon le scénario choisi  
2.7. Scénarios recommandés selon objectif :
- solo
- commerce
- esclaves évadés
- outpost rapide
- arts martiaux

### Partie 3 - Races et morphologies

3.1. Vue d'ensemble des races jouables  
3.2. Tableau maître des races :
- `Greenlander`
- `Scorchlander`
- `Shek`
- `Hive Prince`
- `Hive Worker Drone`
- `Hive Soldier Drone`
- `Skeleton`
- variantes spécifiques et cas particuliers
3.3. Pour chaque race, détail exact de :
- multiplicateurs d'XP de caractéristiques
- multiplicateurs d'XP de compétences
- vitesse de mouvement
- vitesse de combat
- faim (`Hunger Rate`)
- taux de saignement (`Bleed Rate`)
- résistance aux dégâts
- points de vie par membre
- emplacements d'équipement disponibles
- immunités et vulnérabilités
- restrictions de soins
- restrictions d'armure
- performances en nage, furtivité ou port de charge si applicables
3.4. `Greenlander` :
- profil général
- points forts
- points faibles
- usages optimaux
3.5. `Scorchlander` :
- bonus de dextérité, athlétisme, perception ou science selon données exactes
- niche économique et furtive
3.6. `Shek` :
- robustesse
- faim accrue
- limites de certaines compétences
3.7. `Hive Prince` :
- vitesse
- fragilité
- affinités de rôle
3.8. `Hive Worker Drone` :
- rendement utilitaire
- limites de combat
3.9. `Hive Soldier Drone` :
- durabilité spécifique
- slots d'équipement particuliers
3.10. `Skeleton` :
- absence de faim
- réparation robotique
- immunités
- vulnérabilités liées à l'équipement
3.11. Races non standard et variantes rencontrées dans le monde  
3.12. Compatibilité race x rôle :
- tank
- voleur
- tireur
- mineur
- fermier
- éclaireur
- chercheur
3.13. Synergies raciales dans une escouade mixte  

### Partie 4 - Attributs, compétences et progression

4.1. Structure complète de la feuille de statistiques  
4.2. Caractéristiques (`Attributes`) :
- `Strength`
- `Toughness`
- `Dexterity`
- `Perception`
4.3. Compétences de combat (`Combat Skills`) :
- `Melee Attack`
- `Melee Defence`
- `Martial Arts`
- `Dodge`
- `Turrets`
- `Precision Shooting`
4.4. Compétences d'armes (`Weapon Skills`) :
- `Katanas`
- `Sabres`
- `Hackers`
- `Heavy Weapons`
- `Blunt`
- `Polearms`
- `Foreign Sabres` si pertinent dans l'armurerie
4.5. Compétences de distance :
- `Crossbows`
- interaction avec `Perception`
- dispersion et tir allié
4.6. Compétences d'athlétisme et de déplacement :
- `Athletics`
- `Swimming`
4.7. Compétences de furtivité et criminalité :
- `Stealth`
- `Assassination`
- `Thievery`
- `Lockpicking`
4.8. Compétences d'artisanat, science et économie :
- `Labouring`
- `Farming`
- `Cooking`
- `Weapon Smith`
- `Armour Smith`
- `Robotics`
- `Science`
- `Engineering`
- `Medic`
- `Field Medic`
4.9. Gains d'expérience :
- principe général
- opposition de niveau
- multiplicateurs raciaux
- pénalités de saturation à haut niveau
- influence de l'équipement et de l'état physique
4.10. `Strength` en détail :
- influence de la charge (`Encumbrance`)
- influence du port d'un corps
- relation avec le poids des armes
- impact sur vitesse et maniement
4.11. `Dexterity` en détail :
- relation avec dégâts tranchants
- vitesse d'attaque
- maniement des armes légères
4.12. `Toughness` en détail :
- résistance au KO
- récupération
- survie après dégâts
4.13. `Perception` en détail :
- précision à distance
- usage situationnel
4.14. Cap de niveau, progression haute valeur, ralentissement d'XP  
4.15. Effets des blessures, de la faim et de l'équipement sur les statistiques affichées  

### Partie 5 - Santé, blessures et survie

5.1. Anatomie d'un personnage :
- tête
- poitrine
- estomac
- bras
- jambes
5.2. Points de vie par membre selon la race  
5.3. Différence entre dégâts de chair et dégâts structurels robotiques  
5.4. Saignement (`Bleeding`) :
- sources
- vitesse
- stabilisation
- décès
5.5. État de conscience :
- actif
- étourdi
- KO
- coma
- mort
5.6. Seuils critiques par membre et conséquences  
5.7. Effets d'un bras blessé :
- précision
- maniement d'arme
- vitesse d'attaque
5.8. Effets d'une jambe blessée :
- boiterie
- chute
- rampement
5.9. Faim et nutrition :
- consommation
- fréquence
- races concernées
- impact sur performances
5.10. Nourriture :
- valeurs nutritives
- efficacité économique
- usage en voyage
5.11. Météo et environnement :
- acid rain
- gas
- poussière
- chaleur
- protection d'armure
5.12. Récupération naturelle, repos, sommeil et lits  
5.13. Différences entre lit, lit de camp, lit de bar, `Skeleton Repair Bed`  
5.14. Capture par ennemis, esclavagistes et animaux  
5.15. Gestion des corps, inconscients, prisonniers et animaux à terre  

### Partie 6 - Combat

6.1. Principes du combat temps réel avec pause  
6.2. Acquisition de cible et engagement  
6.3. Portée réelle d'arme et distance de frappe  
6.4. `Melee Attack` :
- rôle exact
- comparaison à la défense adverse
6.5. `Melee Defence` :
- blocage
- réduction des coups reçus
6.6. Esquive (`Dodge`) :
- conditions d'usage
- différences avec blocage
- efficacité selon arme, armure et surnombre
6.7. `Martial Arts` :
- fonctionnement à mains nues
- dégâts
- vitesse
- importance de `Dodge`, `Dexterity`, `Strength`
- risques liés à l'absence d'armure
6.8. Attaques normales, lourdes et animations spéciales  
6.9. Gestion du surnombre (`Attack Slots`) :
- nombre d'assaillants effectifs
- influence des mods vs vanilla
6.10. Dégâts tranchants (`Cut Damage`) :
- saignement
- interaction avec armure
- relation avec `Dexterity`
6.11. Dégâts contondants (`Blunt Damage`) :
- trauma immédiat
- interaction avec armure
- relation avec `Strength`
6.12. Dégâts mixtes et conversion via l'armure  
6.13. Multiplicateurs de race et de membre touché  
6.14. Effets de la qualité d'arme :
- `Rusting Blade`
- `Catun`
- `Edge Type`
- `Meitou`
6.15. Combat contre humains, `Skeletons`, animaux, robots de sécurité  
6.16. Combat en intérieur, couloirs, portes et murs  
6.17. Friendly fire, arcs de tir et discipline d'escouade  
6.18. Tourelles (`Turrets`) :
- acquisition
- précision
- dégâts
- défense de base
6.19. Crossbows :
- temps de rechargement
- types de bolts
- pénétration
- usage micro vs auto
6.20. Stagger, interruption, chute, récupération  
6.21. Impact de l'armure lourde sur esquive, arts martiaux et furtivité  
6.22. Choix tactiques :
- tenir la ligne
- harceler
- kiter
- attirer
- isoler un boss

### Partie 7 - Armes, armures et équipement

7.1. Vue d'ensemble de l'équipement portable  
7.2. Slots d'équipement par race  
7.3. Catégories d'armes de mêlée :
- `Katanas`
- `Sabres`
- `Hackers`
- `Blunt`
- `Heavy Weapons`
- `Polearms`
7.4. Pour chaque catégorie :
- vitesse
- poids
- dégâts de base
- proportion `Cut` / `Blunt`
- bonus contre type de cible
- malus d'intérieur
- exigences implicites en `Strength`
7.5. Armes emblématiques :
- `Falling Sun`
- `Fragment Axe`
- `Plank`
- `Nodachi`
- `Desert Sabre`
- `Paladin's Cross`
- autres références majeures
7.6. Qualité des armes et échelons de fabrication  
7.7. Crossbows :
- familles
- rôles
- cadence
- munitions
- stockage des bolts
7.8. Armures :
- tête
- poitrine
- chemises
- jambes
- bottes
- protection faciale
7.9. Statistiques d'armure :
- `Cut Resistance`
- `Harpoon Resistance`
- `Blunt Resistance`
- couverture (`Coverage`)
- pénalités de compétences
- poids
7.10. Interaction armure x dégâts x couverture  
7.11. Cas particuliers :
- armure de `Skeleton`
- armures `Hive`
- restrictions de casque ou de chemise
7.12. Sacs à dos (`Backpacks`) :
- capacité
- empilement
- pénalité de combat
- usages par rôle
7.13. Lanternes, objets utilitaires et consommables d'équipement  
7.14. Choix d'équipement par archétype d'unité  

### Partie 8 - Médecine et robotique

8.1. Système de soins organiques (`First Aid`)  
8.2. Trousse de soin (`First Aid Kit`) :
- vitesse de soin
- efficacité
- qualité
8.3. Soin des `Skeletons` :
- `Skeleton Repair Kit`
- différences de réparation
8.4. `Field Medic` :
- priorité de soin
- automatisation
- intervention en combat
8.5. Bandages, arrêt du saignement et récupération effective  
8.6. Attelles et récupération fonctionnelle si applicable  
8.7. Amputation :
- causes
- seuils critiques
- conséquences immédiates
8.8. Prothèses robotiques :
- principes généraux
- pose et remplacement
- qualité et fabricants
8.9. Types de membres robotiques :
- bras
- jambes
- spécialisations combat, vitesse, travail
8.10. Modificateurs exacts des prothèses :
- `Strength`
- `Dexterity`
- vitesse
- furtivité
- arts martiaux
- manipulation
8.11. Coût, disponibilité et obtention des meilleurs membres  
8.12. Lits de réparation et infrastructure médicale de base  
8.13. Gestion d'une escouade mixte organique / `Skeleton` / amputés  

### Partie 9 - Furtivité, crime et contrôle social

9.1. `Stealth` :
- calcul de détection
- vitesse de progression
- influence de la lumière, de la distance et du nombre d'observateurs
9.2. `Assassination` :
- tentative de KO
- chance de réussite
- immunités ou résistances implicites
9.3. Vol (`Thievery`) :
- conteneurs
- poches
- étals
- bâtiments privés
9.4. `Lockpicking` :
- cages
- portes
- menottes
- coffres
9.5. Système de crime :
- témoin
- propriété
- zone interdite
- agression
- évasion
9.6. Primes (`Bounties`) :
- déclenchement
- juridictions
- arrestation
- encaissement
9.7. Fouille et confiscation par gardes  
9.8. Déguisement (`Disguise`) et infiltration par uniforme  
9.9. Prison :
- cages
- évasion
- comportement des gardes
9.10. Esclavage :
- capture
- libération
- menottes
- travail forcé
- fuite
9.11. Contrebande :
- objets illégaux
- fouilles
- routes sûres

### Partie 10 - Économie et logistique

10.1. Monnaie (`Cats`) et cycle économique du joueur  
10.2. Commerce de ville :
- bars
- magasins d'armes
- armuriers
- vendeurs de sacs
- commerces spécialisés
10.3. Fonctionnement des stocks marchands et rafraîchissement  
10.4. Prix d'achat / vente et facteurs de rentabilité  
10.5. Valeur d'un objet :
- qualité
- état
- catégorie
- illégalité
10.6. Commerce local vs caravanes longues distances  
10.7. Minage :
- cuivre
- fer
- rendement
- sécurité
- automatisation via jobs
10.8. Raffinage et transformation :
- plaques de fer
- matériaux de construction
- chaînes industrielles
10.9. Conteneurs et stockage :
- minerai
- nourriture
- matériaux
- armes
- armures
10.10. Transport de marchandises :
- sacs
- bêtes de somme
- port manuel
- relais
10.11. Contrebande :
- `Hashish`
- alcool
- marchandises régionales
- contrôles frontaliers
10.12. Vol rentable vs commerce légal  
10.13. Revente d'équipement ennemi et pièges de rentabilité  
10.14. Salaires inexistants, coût réel d'une escouade et logistique alimentaire  
10.15. Modèles économiques :
- mineur débutant
- chasseur de primes
- artisan
- producteur de `Hashish`
- pillard de ruines

### Partie 11 - Recherche et artisanat

11.1. `Research Bench` :
- niveaux
- prérequis
- livres nécessaires
11.2. Ressources de recherche :
- `Books`
- `Ancient Science Books`
- `Engineering Research`
- `AI Cores`
11.3. Arbre de recherche :
- infrastructure
- défense
- agriculture
- énergie
- raffinage
- production avancée
11.4. Artisanat d'armes :
- bancs
- matériaux
- niveau de compétence
- qualité produite
11.5. Artisanat d'armures :
- tissus
- plaques
- cuir
- types d'établis
11.6. Robotique :
- fabrication de prothèses
- réparation
- niveau de qualité
11.7. Cuisine :
- recettes
- rendement nutritionnel
- automatisation
11.8. Fabrication de drogues, alcool et biens commerciaux si applicable  
11.9. Goulots d'étranglement industriels :
- énergie
- transport
- stockage
- main-d'oeuvre
11.10. Priorités de recherche recommandées selon style de jeu  

### Partie 12 - Construction de base et automatisation

12.1. Conditions de fondation d'un outpost  
12.2. Choix du site :
- fertilité
- eau
- pierre
- fer
- cuivre
- sécurité
- voisinage politique
12.3. Bâtiments :
- petites maisons
- grands bâtiments
- tours
- structures utilitaires
12.4. Murs, portes et architecture défensive  
12.5. Tourelles et lignes de tir  
12.6. Matériaux de construction et files de production  
12.7. Énergie :
- `Wind Generator`
- `Small Wind Generator`
- `Battery`
- `Generator`
- consommation globale
12.8. Eau :
- puits
- stockage
- dépendance à l'environnement
12.9. Agriculture :
- fertilité
- climat
- cultures (`Wheatstraw`, `Cactus`, `Greenfruit`, `Riceweed`, `Hemp`, `Cotton`)
- croissance
- récolte
12.10. Chaînes alimentaires :
- farine
- pain
- rations
- cuisson avancée
12.11. Élevage et bêtes de somme si applicable au gameplay logistique  
12.12. Jobs (`AI Jobs`) :
- ordre
- priorité
- boucle de production
- transport automatique
12.13. Défense passive et active d'une base  
12.14. Visites et événements :
- marchands
- raids
- demandes de taxes
- dîmes religieuses
- patrouilles
12.15. Influence de la région sur les raids reçus  
12.16. Gestion d'une base minimale vs complexe industriel complet  
12.17. Erreurs classiques d'outpost :
- site trop exposé
- sous-production énergétique
- absence de stockage dédié
- goulots de transport

### Partie 13 - Monde, régions et exploration

13.1. Carte globale et découpage des régions  
13.2. Types de biomes :
- désert
- marais
- plaines
- zones acides
- zones toxiques
- zones de ruines
13.3. Dangers environnementaux par région  
13.4. Circulation sûre en début de partie  
13.5. Ruines, laboratoires, ateliers, `Ancient Labs`, tours et dômes  
13.6. Lockpicking, loot rare et sécurité robotique  
13.7. Cartographie pratique :
- relais commerciaux
- bars sûrs
- postes de garde
- routes de contrebande
13.8. Exploration longue distance :
- vivres
- sacs
- vitesse
- repos
- gestion des blessés
13.9. Zones de progression recommandées par puissance d'escouade  
13.10. Recrutement en voyage :
- bars
- prisonniers
- recrues uniques
13.11. Sites stratégiques pour la recherche avancée  

### Partie 14 - Factions et diplomatie

14.1. Fonctionnement de la réputation (`Relations`)  
14.2. Alliés, neutres, hostiles, hostilité conditionnelle  
14.3. Factions majeures :
- `Holy Nation`
- `United Cities`
- `Shek Kingdom`
- `Western Hive`
- `Machinists`
- autres pôles majeurs du monde
14.4. Factions mineures importantes :
- `Dust Bandits`
- `Black Dragon Ninjas`
- `Cannibals`
- `Flotsam Ninjas`
- `Anti-Slavers`
- `Slave Traders`
- `Reavers`
- `Skin Bandits`
- `Crab Raiders`
- autres groupes régionaux
14.5. Lois, territoire et comportements des gardes  
14.6. Taxes, tributs, dîmes et pression politique sur un outpost  
14.7. Effets des actions du joueur sur les relations :
- soin
- agression
- vol
- arrestation
- remise de prime
- aide militaire
14.8. Prisonniers de valeur et leaders de faction  
14.9. `World States` :
- principe
- déclencheurs
- conséquences sur villes et contrôle territorial
14.10. Chute de factions et recomposition régionale  
14.11. Diplomatie utile selon style de jeu :
- marchand
- criminel
- colon
- anti-esclavagiste

### Partie 15 - Faune, boss et rencontres spéciales

15.1. Bestiaire global de `Kenshi`  
15.2. Créatures animales :
- `Beak Things`
- `Bonedogs`
- `Garru`
- `Bulls`
- `Goats`
- `River Raptors`
- `Blood Spiders`
- `Skin Spiders`
- autres espèces majeures
15.3. Prédateurs, herbivores, charognards et IA de meute  
15.4. Vitesse, dégâts, résistance et comportement des principales créatures  
15.5. Faune utile :
- portage
- commerce
- défense
- nourriture
15.6. Ennemis humanoïdes spéciaux :
- berserkers
- ninjas
- cannibales
- robots anciens
15.7. Boss et personnages uniques :
- chefs de bandits
- leaders de faction
- cibles à prime majeure
- gardiens de ruines
15.8. Récompenses, butin et risques associés  
15.9. Zones de chasse et zones à éviter selon niveau  
15.10. Capturer, neutraliser ou contourner un boss  

### Partie 16 - Stratégies avancées

16.1. Progression solo vs progression d'escouade  
16.2. Construire une escouade spécialisée :
- frontline
- tireurs
- voleurs
- porteurs
- médecins
- ingénieurs
16.3. Entraînement optimisé des statistiques sans mods  
16.4. Monter `Strength`, `Toughness`, `Dexterity`, `Stealth` et `Martial Arts` efficacement  
16.5. Routes économiques de début, milieu et fin de partie  
16.6. Passer du nomadisme à l'outpost  
16.7. Gestion avancée des raids et de la défense  
16.8. Build d'équipement selon race et rôle  
16.9. Routes de recherche prioritaire  
16.10. Préparation à l'exploration de ruines de haut niveau  
16.11. Erreurs de micromanagement les plus fréquentes  

### Partie 17 - Annexes de référence

17.1. Glossaire bilingue français / anglais des termes de `Kenshi`  
17.2. Tableaux récapitulatifs des races et multiplicateurs  
17.3. Tableaux des armes, classes, qualités et usages  
17.4. Tableaux des armures et pénalités  
17.5. Tableaux des nourritures et rendement nutritionnel  
17.6. Tableaux des cultures, fertilité et climat  
17.7. Tableaux des factions, relations et zones d'influence  
17.8. Tableaux des matériaux, chaînes de production et recherches  
17.9. Checklist de création de base  
17.10. Checklist d'expédition de ruines  
17.11. Checklist de contrebande et de commerce  
17.12. Index alphabétique final des systèmes, objets, factions et créatures  

---

## Ordre de rédaction prévu

1. Partie 1 - Fondamentaux de `Kenshi`
2. Partie 2 - Création de personnage
3. Partie 3 - Races et morphologies
4. Partie 4 - Attributs, compétences et progression
5. Partie 5 - Santé, blessures et survie
6. Partie 6 - Combat
7. Partie 7 - Armes, armures et équipement
8. Partie 8 - Médecine et robotique
9. Partie 9 - Furtivité, crime et contrôle social
10. Partie 10 - Économie et logistique
11. Partie 11 - Recherche et artisanat
12. Partie 12 - Construction de base et automatisation
13. Partie 13 - Monde, régions et exploration
14. Partie 14 - Factions et diplomatie
15. Partie 15 - Faune, boss et rencontres spéciales
16. Partie 16 - Stratégies avancées
17. Partie 17 - Annexes de référence

---

## Partie 1 - Fondamentaux de `Kenshi`

> **Portée de cette partie :** expliquer les règles structurelles du jeu avant d'entrer dans les systèmes spécialisés comme les races, les statistiques, le combat, l'économie, la base, la médecine ou la diplomatie avancée.

### 1.1. Nature du jeu : sandbox, RPG d'escouade, survie, city-builder

`Kenshi` est un jeu **sandbox solo** en temps réel avec pause qui combine plusieurs couches de gameplay :

| Couche | Description | Conséquence pratique |
|---|---|---|
| RPG | Les personnages progressent via des statistiques et des compétences qui montent par l'usage | Un début de partie très faible est normal |
| Jeu d'escouade | Le joueur contrôle un ou plusieurs personnages simultanément | La survie dépend souvent de la coordination, pas d'un héros unique |
| Survie | Blessures, faim, esclavage, capture et environnement peuvent tuer sans combat "équitable" | Fuir, se cacher et récupérer sont des mécaniques centrales |
| Simulation de monde | Les factions, patrouilles, villes, gardes, caravanes et créatures vivent indépendamment du joueur | Le monde ne "tourne" pas autour du personnage principal |
| Construction / gestion | Le joueur peut acheter des bâtiments en ville ou fonder un outpost complet | `Kenshi` devient progressivement aussi un jeu de production et de défense |

Le principe fondateur de `Kenshi` est simple : **le jeu ne protège pas le joueur**. Un nouveau personnage n'a pas de statut spécial, pas d'invulnérabilité narrative, et pas de bonus caché parce qu'il s'agit d'un personnage joueur. Les ennemis, gardes, bandits, esclavagistes, prédateurs et grandes factions appliquent leurs règles normales au joueur.

Conséquences directes :

- perdre un combat n'est pas exceptionnel, c'est une étape normale de progression
- survivre à une défaite est souvent plus important que gagner immédiatement
- l'accumulation de compétences, de matériel, d'alliés et de logistique compte plus qu'un "build" de départ
- le jeu récompense la prudence, la lecture du terrain et l'exploitation du monde vivant

### 1.2. Logique du monde persistant

Le monde de `Kenshi` est conçu comme un système persistant où les villes, les routes, les factions et les groupes mobiles existent indépendamment du joueur.

#### Ce que cela signifie concrètement

- les patrouilles continuent d'exister même si le joueur ne les a pas provoquées
- les gardes de ville affrontent naturellement les bandits ou les créatures hostiles
- un lieu dangereux ne s'adapte pas au niveau du joueur
- voyager dans une zone de haut niveau trop tôt reste réellement dangereux
- une ville peut devenir plus ou moins sûre selon l'état du monde et certaines conséquences de factions

#### Le joueur n'est pas "le centre du script"

Contrairement à de nombreux RPG, `Kenshi` ne repose pas sur une progression par quêtes principales. Le moteur de progression vient surtout de la combinaison suivante :

1. survivre
2. gagner de la mobilité
3. améliorer l'équipement et les statistiques
4. recruter
5. stabiliser l'économie
6. influencer le monde via les factions, les chefs, les captures et les `World States`

Cette structure explique pourquoi des actions apparemment modestes, comme miner du cuivre, louer des mercenaires ou acheter une maison en ville, peuvent être stratégiquement plus importantes qu'un combat risqué.

### 1.3. Gestion du temps

`Kenshi` fonctionne en **temps réel avec pause**. Le joueur peut à tout moment interrompre l'action, changer des ordres, redistribuer l'équipement ou planifier un déplacement.

#### Vitesses de jeu

Selon les contrôles par défaut documentés par le wiki :

| Touche par défaut | Fonction |
|---|---|
| `Spacebar` | Pause |
| `F2` | Vitesse normale |
| `F3` | Vitesse x2 |
| `F4` | Vitesse x5 |
| `F5` | Sauvegarde rapide |
| `F9` | Chargement rapide |

#### Effets pratiques de la pause

La pause est un outil de gestion essentiel, pas un "mode facile". Elle sert notamment à :

- interrompre une fuite pour redéfinir un trajet
- changer d'arme, de sac ou de rôle à distance / mêlée
- donner des ordres de soins juste après une bataille
- séparer une escouade en plusieurs groupes
- éviter des erreurs de clic pendant un combat dense

#### Accélération du temps

Les vitesses élevées (`F3`, `F4`) servent surtout à :

- traverser des zones sûres
- attendre une récupération, une production ou un trajet
- gérer des tâches répétitives de ville ou d'outpost

En revanche, jouer en vitesse élevée dans une zone hostile augmente fortement le risque :

- d'entrer dans l'aggro d'un groupe sans le voir
- de laisser un personnage se faire intercepter loin de la caméra
- de manquer un saignement critique ou une chute d'un membre sous 0
- de rater une fouille de contrebande, une sommation de garde ou un changement de cible

#### Calculs hors champ

Même si la précision de certaines situations dépend de la présence à l'écran et de l'IA active locale, `Kenshi` continue de faire évoluer le monde et les personnages pendant les déplacements, les voyages et de nombreuses tâches automatisées. Cela explique pourquoi :

- une escouade isolée peut rencontrer un danger pendant que le joueur surveille un autre groupe
- des jobs de production et de transport continuent tant que leurs prérequis sont réunis
- l'accélération du temps reste utile pour les boucles logistiques

### 1.4. Contrôle d'un personnage vs contrôle d'une escouade

Au début, le joueur peut jouer comme s'il contrôlait un seul survivant. En pratique, `Kenshi` est pensé pour devenir un jeu de **gestion multi-personnages**.

| Mode de jeu | Avantages | Limites |
|---|---|---|
| Solo | Micro-gestion simple, progression lisible, coût alimentaire réduit | Mort ou coma sans secours = risque maximal |
| Petit groupe | Soins croisés, spécialisation légère, meilleure survie | Demande plus de nourriture et de coordination |
| Escouade complète | Rôles spécialisés, production, exploration et combat simultanés | Gestion logistique, équipement et pathfinding plus exigeants |

#### Pourquoi deux personnages valent souvent bien plus qu'un

Un personnage caché ou resté hors combat peut :

- soigner les blessés après la bataille
- récupérer un corps ou du butin
- libérer un prisonnier
- sauver une tentative de départ ratée

Dans `Kenshi`, une défaite n'est pas forcément fatale si **quelqu'un reste debout, caché ou capable de revenir ensuite**.

#### Sélection et contrôle de base

Selon les contrôles par défaut du wiki :

- `1` à `0` sélectionnent les personnages selon leur position dans l'escouade
- appuyer deux fois sur le chiffre recentre la caméra sur le personnage
- `Tab` fait défiler les escouades
- clic gauche sélectionne
- `Shift + clic gauche` ajoute un personnage à la sélection
- clic droit sur le sol donne un ordre de déplacement
- clic droit sur une unité ou un objet déclenche l'action par défaut
- maintien du clic droit ouvre le menu contextuel d'actions disponibles

### 1.5. IA générale des personnages

Une grande partie de l'efficacité dans `Kenshi` ne vient pas de la force brute, mais d'une bonne compréhension de l'IA des ordres.

#### Les sept boutons d'état les plus importants

Le HUD de personnage utilise notamment les boutons suivants :

| Bouton | Rôle général |
|---|---|
| `Block` | Le personnage ne cherche plus à frapper et favorise la défense |
| `Hold` | Il tient sa position au lieu de poursuivre librement |
| `Passive` | Il n'initie pas de combat automatiquement |
| `Jobs` | Il exécute les tâches automatiques assignées |
| `Ranged` | Il privilégie l'usage des armes à distance si possible |
| `Taunt` | Il cherche davantage à attirer l'attention ennemie |
| `Sneak` | Il passe en mode furtif |

#### `Block`

Le wiki indique que `Block` donne **+20** aux compétences défensives concernées (`Melee Defence` et `Dodge`), en contrepartie du fait que le personnage cesse d'attaquer volontairement. C'est un outil très utile pour :

- temporiser contre un ennemi supérieur
- retenir une cible pendant qu'un second combattant frappe
- protéger un personnage fragile
- survivre le temps qu'un tireur se replace

#### `Hold`

`Hold` évite les poursuites inutiles. C'est essentiel pour :

- garder une ligne devant une porte
- empêcher des tourelliers ou tireurs de quitter leur poste
- éviter qu'un combattant parte seul hors de portée des soins

#### `Passive`

`Passive` empêche l'IA d'engager d'elle-même. Très utile pour :

- les soigneurs
- les porteurs
- les éclaireurs
- les personnages cachés qui doivent absolument survivre

#### `Jobs`

`Jobs` active l'automatisation des tâches assignées. C'est le socle de tout gameplay de production et d'outpost, mais il sert aussi en petit comité pour :

- soigner automatiquement après combat
- transporter les ressources
- nourrir une chaîne de production
- retourner à un poste précis

#### Suivi, assistance et comportement

Sans entrer encore dans le détail des jobs avancés, il faut retenir que l'IA réagit à une combinaison de :

- ordre manuel immédiat
- état du bouton (`Passive`, `Hold`, `Jobs`, etc.)
- équipement disponible
- distance à la cible
- accessibilité du chemin
- menace locale

Une règle importante de lecture du jeu est la suivante : **quand un personnage agit "bizarrement", il obéit presque toujours à une priorité valide du moteur** plutôt qu'à une erreur aléatoire.

### 1.6. Sauvegardes, chargements et `Import Game`

`Kenshi` autorise un style de jeu très libre, mais aussi très punitif. La gestion des sauvegardes fait donc partie des fondamentaux.

#### Sauvegardes normales et rapides

- `F5` effectue une sauvegarde rapide
- `F9` charge la sauvegarde rapide
- les sauvegardes classiques restent utiles pour marquer une étape stable de campagne

#### À quoi sert `Import Game`

`Import Game` n'est pas simplement un "chargement". C'est une fonction de reconstruction partielle de partie, souvent utilisée pour :

- assainir une sauvegarde après de longues sessions
- intégrer proprement certains changements de mods
- recommencer une campagne en conservant certains acquis structurels

#### Éléments généralement conservables via `Import Game`

D'après les références disponibles, `Import Game` peut notamment permettre de conserver ou réinitialiser certains éléments comme :

- les bâtiments possédés
- les recherches effectuées
- les PNJ uniques morts ou emprisonnés
- les relations de factions

#### Conséquence pratique

Utiliser `Import Game` peut donc modifier fortement la continuité de campagne. Ce n'est pas une simple commodité d'interface : c'est un outil de maintenance et de continuité du monde.

### 1.7. Mort, inconscience, capture, emprisonnement, esclavage

L'un des points les plus importants à comprendre très tôt est que **perdre un combat n'a pas une seule issue**.

| État après défaite | Conséquence typique |
|---|---|
| Inconscience simple | Le personnage peut se relever plus tard s'il ne meurt pas de ses blessures |
| Saignement non soigné | Le personnage peut mourir après le combat |
| Capture par une faction | Emprisonnement, fouille, confiscation ou esclavage |
| Prédation animale | Risque d'être dévoré ou mutilé selon la créature |
| Défaite en ville | Les gardes peuvent arrêter au lieu de tuer |

Cette structure produit une logique de jeu très particulière :

- une défaite contre des bandits n'est pas équivalente à une défaite contre des `Beak Things`
- être battu près d'une ville est souvent bien moins dangereux qu'au milieu d'une zone sauvage
- être capturé peut parfois être survivable, voire exploitable pour entraîner certaines compétences, mais reste une situation de contrainte

Le joueur doit donc toujours lire une situation en termes de **type d'ennemi + lieu + capacité de secours**.

### 1.8. Système de sélection, d'ordres et de priorités

Dans `Kenshi`, un ordre manuel a souvent priorité immédiate, mais il cohabite ensuite avec le reste de l'IA.

#### Ordres fondamentaux

| Action | Effet de base |
|---|---|
| Clic droit au sol | Déplacement |
| Clic droit sur allié | Interaction contextuelle, suivi, soin ou échange selon cas |
| Clic droit sur ennemi | Attaque ou interaction hostile pertinente |
| Clic droit maintenu | Menu d'actions disponibles |
| `R` | Arrêter l'action en cours |

#### Pourquoi les personnages changent parfois d'action

Un personnage peut interrompre ce qu'il faisait pour l'une des raisons suivantes :

- cible devenue inaccessible
- priorité de `Jobs`
- ennemi trop éloigné ou perdu
- changement d'arme automatique
- ordre de soin
- impossibilité de chemin

L'exemple classique est celui d'un personnage équipé d'une arme avec pénalité d'intérieur : s'il entre en bâtiment et possède une arme secondaire adaptée dans `Weapon 2`, il peut basculer automatiquement dessus.

### 1.9. Interface générale

L'interface de `Kenshi` demande une vraie phase d'apprentissage. Les panneaux les plus importants sont les suivants :

| Touche par défaut | Panneau |
|---|---|
| `C` | Fiche de personnage / statistiques |
| `I` | Inventaire |
| `M` | Carte |
| `T` | Technologie / recherche |
| `Y` | File de fabrication (`Crafting Queue`) |
| `B` | Mode construction |

#### Ce que le joueur doit surveiller en priorité

- état de santé global des membres
- faim
- vitesse de déplacement réelle
- état des boutons `Jobs`, `Passive`, `Hold`, `Sneak`, `Ranged`
- type d'arme actuellement active
- menace autour du groupe sur la carte et à l'écran

#### La carte n'est pas une garantie de sécurité

La carte est essentielle pour planifier un trajet, mais elle ne remplace pas l'observation du terrain. Un trajet "court" peut être beaucoup plus dangereux qu'un détour sûr si la zone traversée contient :

- faune prédatrice rapide
- patrouilles hostiles
- contrôles de contrebande
- relief défavorable
- climat dangereux

### 1.10. Différence entre possession en ville et possession en outpost

`Kenshi` distingue fortement deux formes de développement économique : **acheter en ville** et **fonder son propre outpost**.

| Modèle | Avantages | Inconvénients |
|---|---|---|
| Bâtiment acheté en ville | Sécurité des gardes, accès marchand immédiat, faible exposition aux raids externes | Place limitée, production contrainte, dépendance à la ville |
| Outpost autonome | Contrôle total, agriculture, industrie, défense et recherche à grande échelle | Exposition politique, raids, besoins en énergie, eau, logistique et défense |

#### Maison en ville

Acheter un bâtiment urbain est souvent la première étape rationnelle d'une campagne stable. Cela permet de :

- stocker du matériel en zone relativement sûre
- installer des bancs de recherche
- centraliser l'équipement et les soins
- fabriquer certains objets sans déclencher immédiatement la pression du monde extérieur

#### Outpost

Fonder un outpost déclenche une autre échelle de jeu :

- besoin d'une chaîne de ressources
- automatisation via `Jobs`
- défense active et passive
- gestion des visiteurs, taxes, raids ou exigences de factions selon la zone

En pratique, beaucoup de campagnes efficaces suivent cette progression :

1. survie mobile
2. revenu régulier
3. achat d'une maison en ville
4. recherche et équipement
5. fondation d'un outpost seulement quand l'escouade peut le défendre

### Résumé opérationnel de la Partie 1

| Point clé | À retenir |
|---|---|
| Philosophie du jeu | Le monde ne favorise pas le joueur |
| Progression | Survivre et récupérer est aussi important que vaincre |
| Contrôle | La pause et les ordres précis sont des outils majeurs |
| Escouade | Un second personnage augmente énormément les chances de survie |
| IA | Les boutons d'état (`Block`, `Hold`, `Passive`, `Jobs`, etc.) changent profondément le comportement |
| Sauvegarde | `Import Game` est un outil de continuité, pas juste un chargement |
| Défaite | La conséquence dépend du lieu, de l'ennemi et de la capacité de secours |
| Développement | Ville d'abord, outpost ensuite, dans la plupart des campagnes prudentes |

---

## Partie 2 - Création de personnage

> **Portée de cette partie :** couvrir l'écran de départ, les `Game Starts`, les restrictions de race, la personnalisation visuelle, les ressources initiales et les conséquences stratégiques immédiates du choix de départ.

### 2.1. Écran de départ et paramétrage initial

Quand on lance une nouvelle partie dans `Kenshi`, le jeu commence par l'écran **Choose Your Beginning**, c'est-à-dire le choix du `Game Start`. Ce choix détermine dès le départ :

- le nombre de personnages contrôlés
- les races autorisées
- la position de départ
- l'argent initial (`Cats`)
- l'équipement et les soins disponibles
- l'état de faim initial
- les relations de factions
- les primes éventuelles
- parfois des blessures ou handicaps déjà présents

Le choix du départ ne modifie pas les règles globales de progression du jeu. Un départ indiqué comme plus facile donne de meilleures **circonstances initiales**, mais n'accorde pas d'accélération cachée d'expérience.

#### Les informations affichées par un `Game Start`

Le wiki liste les paramètres suivants pour les départs vanilla :

| Paramètre | Signification |
|---|---|
| `Difficulty` | Difficulté de situation de départ, pas difficulté globale du système de progression |
| `Playstyle` | Orientation suggérée (`RPG`, `Trading RPG`, `Wanted Criminal`, `Action RPG`, `Real-time Strategy`) |
| `Malnourished` | Si `True`, l'escouade commence à **170/300 Hunger** |
| `Squad info` | Nombre d'unités, statistiques, objets et état initial |
| `Bounty` | Prime de départ éventuelle |
| `Relations` | Relations de départ avec certaines factions |
| `Money` | Argent initial |
| `Location` | Position de départ |

#### Règles générales utiles à retenir

- sauf mention contraire, les personnages de départ commencent avec **1 dans toutes les statistiques**
- certains départs ajoutent une **randomisation de stats** ou un profil spécifique à un membre particulier
- certains départs sont marqués d'un `*`, ce qui indique une **restriction de race**
- plusieurs départs commencent avec plusieurs personnages personnalisables successivement
- certains départs placent immédiatement le joueur dans une situation hostile active

### 2.2. Tableau maître des `Game Starts` vanilla

| Départ | Effectif | Difficulté | Argent | Malnourished | Lieu | Particularité majeure |
|---|---:|---|---:|---|---|---|
| `Wanderer` | 1 | Default | c.1000 | Non | `The Hub` | Départ standard équilibré |
| `The Wandering Trader` | 1 + 1 `Pack Bull` | Easy | c.0 | Non | `Trader's Edge` | Commerce, +75 `Traders Guild` |
| `The Holy Sword` | 1 | Harder | c.100 | Non | `The Hub` | Prime c.20,000, `Nodachi` `Edgewalkers` |
| `The Cannibal Hunters` | 2 | Dodgy | c.9 | Non | `Cannibal Village` | Attaque quasi immédiate |
| `The Hive Exile*` | 1 | Hard | c.0 | Non | `Hive Village` | Départ `Hive` seul, sans équipement |
| `Son of a Captain` | 1 | Normal | c.0 | Non | `The Hub` | +100 `United Cities`, -100 `Holy Nation` |
| `The Slaves*` | 2 | Hard | c.0 | Oui | `Rebirth` | Départ en esclavage, menottes, cages |
| `Rock Bottom` | 1 | Very Hard | c.0 | Oui | `The Great Desert` | Bras gauche manquant |
| `Empire Citizen` | 1 | Default | c.750 | Non | `Sho-Battai` | Départ urbain pauvre en `United Cities` |
| `Holy Nation Citizen*` | 1 | Default | c.200 | Non | `Bad Teeth` ou `Stack` | Humain uniquement, +15 `Holy Nation` |
| `Guy with a Dog` | 1 + 1 `Bonedog` | Normal | c.13 | Oui | `Bast` | Chien bébé, progression asymétrique |
| `The Freedom Seekers` | 6 | Easy / Hard Combination | c.4,000 | Non | `Waystation` aléatoire | Départ orienté fondation d'outpost |
| `Nobodies` | 5 | Easy | c.0 | Oui | `The Hub` ou `Waystation Ruins` | Groupe faible mais nombreux |

### 2.3. Sélection de la race, du genre et de l'apparence

Après le choix du `Game Start`, le joueur entre dans l'écran de **Character Customization**.

#### Ce que l'on peut choisir au départ

Selon le départ, le joueur peut personnaliser :

- la race
- parfois la sous-race selon les restrictions du départ
- le genre sur les personnages qui le permettent
- le nom
- la coiffure
- la barbe pour les humains masculins
- la couleur des cheveux
- les proportions corporelles

#### Restrictions importantes

- certaines parties commencent avec des restrictions de race imposées par le `Game Start`
- il est possible de re-personnaliser un personnage plus tard via un `Plastic Surgeon`
- le `Plastic Surgeon` **ne permet pas de changer la race**
- après le recrutement de nombreux `Generic Recruits`, le jeu réouvre aussi un écran de personnalisation
- on ne peut pas modifier librement la race et le genre de tous les PNJ recrutés

#### Curseurs corporels documentés

Le wiki documente notamment des réglages pour :

- largeur de poitrine
- largeur d'épaules
- volume des bras
- taille des mains
- longueur et largeur du cou
- taille et forme de tête
- taille globale
- posture
- masse corporelle
- longueur et forme des jambes
- hanches
- pieds
- taille
- ventre
- tour de taille

Pour les personnages féminins, le wiki mentionne aussi :

- taille de poitrine
- fermeté
- forme

#### Effet gameplay de l'apparence

Le wiki de référence décrit en détail les options visuelles, mais **ne documente pas de bonus de statistiques directs liés aux curseurs esthétiques**. En l'absence de source chiffrée fiable, il faut traiter cette partie comme **principalement cosmétique** dans le cadre d'un guide strictement mécanique.

### 2.4. Effets pratiques de la taille et de la morphologie

Dans une lecture strictement prudente des sources :

- la **race** a des effets mécaniques réels et majeurs
- le **départ choisi** a des effets mécaniques réels et majeurs
- l'**apparence personnalisée** n'a pas de modificateur chiffré explicitement documenté par les sources consultées ici

Conclusion pratique : au moment de la création, le joueur doit d'abord optimiser :

1. le `Game Start`
2. la race autorisée par ce départ
3. la composition de l'escouade initiale
4. l'équipement et les relations de départ

La morphologie visuelle vient seulement après ces choix.

### 2.5. Nommage, personnalisation et lisibilité en escouade

Le renommage n'est pas seulement cosmétique. Dans une campagne longue, il sert à :

- identifier rapidement un rôle (`Medic`, tireur, éclaireur, porteur)
- distinguer plusieurs recrues de même race
- améliorer la lisibilité d'une escouade fragmentée sur plusieurs zones

Bonnes pratiques de lisibilité :

- utiliser des noms courts
- éviter des noms trop proches phonétiquement
- distinguer immédiatement les personnages critiques pour la survie
- repérer les unités non-combattantes par nommage cohérent

### 2.6. Les 13 départs vanilla en détail

#### `Wanderer`

| Élément | Détail |
|---|---|
| Effectif | 1 personnage |
| Difficulté | `Default` |
| Playstyle | `RPG` |
| Argent | c.1000 |
| Faim | non malnourri |
| Lieu | `The Hub` |
| Prime | aucune |
| Relations | défaut |
| Stats | 1 partout |
| Équipement | `Iron Club` qualité `Unknown`, `Rag Loincloth` |

Analyse de départ :

- c'est le départ vanilla de référence
- il laisse la plus grande liberté de progression
- il offre peu de puissance immédiate mais peu de contraintes cachées

#### `The Wandering Trader`

| Élément | Détail |
|---|---|
| Effectif | 1 personnage + 1 `Pack Bull` adolescent |
| Difficulté | `Easy` |
| Playstyle | `Trading RPG` |
| Argent | c.0 |
| Faim | non malnourri |
| Lieu | `Trader's Edge` |
| Prime | aucune |
| Relations | +75 avec `Traders Guild` |
| Stats du personnage | 1 partout |
| Équipement porté | `Trader's Wooden Backpack`, `Wooden Sandals`, `Trader's Leathers` `Shoddy` (5% `Standard`), `Samurai Clothpants` |
| Inventaire | 5 `Luxury Goods`, 6 `Hacksaws`, 2 `Gohan`, 2 `Standard First Aid Kits` |
| Animal | `Pack Bull` ado avec statistiques de combat à 25, randomisées par 3, et `Bull Backpack` |

Analyse de départ :

- départ excellent pour le commerce mobile
- très fort en capacité de transport
- bien moins intuitif qu'il n'y paraît si on ne maîtrise pas les routes sûres

#### `The Holy Sword`

| Élément | Détail |
|---|---|
| Effectif | 1 personnage |
| Difficulté | `Harder` |
| Playstyle | `Wanted Criminal` |
| Argent | c.100 |
| Faim | non malnourri |
| Lieu | `The Hub` |
| Prime | c.20,000 |
| Prime détenue par | `The Holy Nation` et `United Cities` |
| Relations | -100 `The Holy Nation`, -100 `Imperial Lords` |
| Stats | 1 partout avec randomisation de 3 |
| Équipement | `Nodachi` qualité `Edgewalkers` (répartition égale `Edge 1`, `Edge 2`, `Edge 3`), `Black Cloth Shirt`, `Ninja Pants`, `Ninja Rags` `Shoddy` (5% `Standard`) |
| Inventaire | 1 `Standard First Aid Kit` |

Analyse de départ :

- énorme pic de puissance via l'arme
- mais pression politique immédiate
- excellent départ pour joueur sachant éviter certaines juridictions

#### `The Cannibal Hunters`

| Élément | Détail |
|---|---|
| Effectif | 2 personnages |
| Difficulté | `Dodgy` |
| Playstyle | `Action RPG` |
| Argent | c.9 |
| Faim | non malnourri |
| Lieu | `Cannibal Village` |
| Prime | aucune |
| Relations | défaut |
| Personnage 1 | 5 dans les `Combat Skills`, 1 `Standard First Aid Kit` |
| Personnage 2 | 2 dans les `Combat Skills`, 20 dans les `Thievery Skills`, 1 `Standard First Aid Kit`, 1 `Splint Kit` |

Analyse de départ :

- départ de crise immédiate
- punitif pour un premier run
- intéressant pour apprendre la priorité absolue de fuite, soin et séparation d'escouade

#### `The Hive Exile*`

| Élément | Détail |
|---|---|
| Effectif | 1 personnage |
| Difficulté | `Hard` |
| Playstyle | `RPG` |
| Argent | c.0 |
| Faim | non malnourri |
| Lieu | `Hive Village` |
| Prime | aucune |
| Relations | défaut |
| Stats | 1 partout |
| Équipement | aucun équipement notable de départ documenté |
| Restriction | uniquement `Hive Prince`, `Soldier Drone` ou `Hive Worker Drone` occidentaux |

Analyse de départ :

- excellent départ pour apprendre les contraintes propres aux `Hivers`
- très fragile économiquement au tout début
- particulièrement dépendant d'une sortie rapide de `Vain`

#### `Son of a Captain`

| Élément | Détail |
|---|---|
| Effectif | 1 personnage |
| Difficulté | `Normal` |
| Playstyle | `RPG` |
| Argent | c.0 |
| Faim | non malnourri |
| Lieu | `The Hub` |
| Prime | aucune |
| Relations | +100 `United Cities`, -100 `The Holy Nation` |
| Stats | 1 partout |
| Équipement | `Leather Shirt` `Shoddy` (5% `Standard`), `Samurai Clothpants`, `Drifter's Boots`, `Katana` qualité `Catun` avec chance égale `Catun 1`, `Catun 2`, `Catun 3` |
| Inventaire | `Gohan`, 1 `Standard First Aid Kit` |

Analyse de départ :

- départ diplomatiquement asymétrique
- meilleur accès au monde `United Cities`
- bien plus risqué à l'approche des territoires `Holy Nation`

#### `The Slaves*`

| Élément | Détail |
|---|---|
| Effectif | 2 personnages, affectés par le `Squad Size Multiplier` |
| Difficulté | `Hard` |
| Playstyle | `RPG` |
| Argent | c.0 |
| Faim | malnourri, donc 170/300 `Hunger` |
| Lieu | `Rebirth` |
| Prime | aucune |
| Relations | défaut |
| Stats | 1 partout |
| Équipement | `Dyed Trousers`, `Dyed Robes`, `Prisoner Shackles` verrouillées |
| Restriction | impossible de commencer en `Skeleton` |

Analyse de départ :

- départ extrêmement formateur pour `Stealth`, `Lockpicking`, `Toughness` et gestion du risque
- l'un des départs les plus scénarisés sans être scripté
- très fort pour une campagne d'évasion et de reconstruction

#### `Rock Bottom`

| Élément | Détail |
|---|---|
| Effectif | 1 personnage |
| Difficulté | `Very Hard` |
| Playstyle | `RPG` |
| Argent | c.0 |
| Faim | malnourri, donc 170/300 `Hunger` |
| Lieu | `The Great Desert`, à l'est de `Sho-Battai` |
| Prime | aucune |
| Relations | défaut |
| Stats | 1 partout |
| État physique | bras gauche manquant |

Analyse de départ :

- un des départs les plus durs du jeu vanilla
- combine pauvreté, faim, zone hostile et handicap structurel
- très bon choix uniquement si l'on veut une campagne de survie pure

#### `Empire Citizen`

| Élément | Détail |
|---|---|
| Effectif | 1 personnage |
| Difficulté | `Default` |
| Playstyle | `RPG` |
| Argent | c.750 |
| Faim | non malnourri |
| Lieu | `Sho-Battai` |
| Prime | aucune |
| Relations | défaut |
| Stats | 1 partout |
| Équipement | `Rag Shirt`, `Halfpants (ragged)`, `Wooden Sandals` |

Analyse de départ :

- départ urbain simple et efficace
- meilleur encadrement marchand immédiat que `Wanderer`
- plus exposé au contexte politique et social des `United Cities`

#### `Holy Nation Citizen*`

| Élément | Détail |
|---|---|
| Effectif | 1 personnage |
| Difficulté | `Default` |
| Playstyle | `RPG` |
| Argent | c.200 |
| Faim | non malnourri |
| Lieu | `Bad Teeth` ou `Stack` |
| Prime | aucune |
| Relations | +15 `The Holy Nation` |
| Stats | 1 partout |
| Équipement | `Iron Club` qualité `Unknown`, `Stout Hessian` `Shoddy` (5% `Standard`), `Cloth Shirt`, `Drifter's Boots` `Shoddy` (5% `Standard`) |
| Inventaire | 1 `The Holy Flame` |
| Restriction | humain uniquement |

Analyse de départ :

- départ confortable pour apprendre les zones `Holy Nation`
- très différent selon que l'on joue un humain accepté ou un profil plus politiquement exposé par la suite

#### `Guy with a Dog`

| Élément | Détail |
|---|---|
| Effectif | 1 humanoïde + 1 `Bonedog` bébé |
| Difficulté | `Normal` |
| Playstyle | `RPG` |
| Argent | c.13 |
| Faim | malnourri, donc 170/300 `Hunger` |
| Lieu | `Bast` |
| Prime | aucune |
| Relations | défaut |
| Humanoïde | 1 partout, `Basic First Aid Kit`, `Rag Loincloth`, `Iron Stick` qualité `Unknown` |
| Animal | `Bonedog` bébé avec 20 en statistiques de combat randomisées par 5, mais pénalisé fortement par l'âge au départ |

Analyse de départ :

- départ trompeur : l'animal semble faible au début mais devient bien plus utile avec l'âge
- gestion de la faim très importante très tôt
- bon départ pour joueur voulant une dynamique maître + animal

#### `The Freedom Seekers`

| Élément | Détail |
|---|---|
| Effectif | 6 personnages |
| Difficulté | `Easy / Hard Combination` |
| Playstyle | `Real-Time Strategy` |
| Argent | c.4,000 |
| Faim | non malnourri |
| Lieu | `Waystation` aléatoire |
| Prime | `Old Soldier` : c.20,000 voulu par `The Holy Nation` |
| Relations | défaut |
| Matériel collectif | 5 `Wooden Backpacks`, 20 `Building Materials`, 20 `Iron Plates`, 4 `Fabrics`, 10 `Wheatstraw`, 17 `Gohan`, 9 `Basic First Aid Kits`, 1 `Standard First Aid Kit`, 1 blueprint `Wheatstraw Farming` |
| Recherche déjà connue | `Storm House`, `Storage: Wheatstraw` |
| Membres standards | 5 membres avec 1 partout, `Halfpants (Ragged)`, `Wakizashi` qualité `Unknown` |
| Membre spécial | 1 `Old Soldier` avec statistiques moyennes d'environ 20-25, `Horse Chopper` qualité `Ancient`, `Leather Shirt` `Shoddy` (5% `Standard`), `Samurai Clothpants`, `Drifter's Boots` |

Le wiki donne pour l'`Old Soldier` les valeurs suivantes :

- 25 `Strength`
- 25 `Toughness`
- 25 `Melee Attack`
- 25 `Melee Defence`
- 25 `Athletics`
- 20 `Dexterity`
- 20 `Labouring`
- 20 `Blunt`
- 20 `Hackers`
- 20 `Heavy Weapons`
- 20 `Sabres`
- 15 `Turrets`
- 10 `Martial Arts`
- 10 `Medic`
- 10 `Katanas`

Analyse de départ :

- le meilleur départ vanilla pour une fondation rapide de base
- très puissant sur le plan logistique
- mais plus exigeant en micro-gestion et en nourriture qu'un départ solo

#### `Nobodies`

| Élément | Détail |
|---|---|
| Effectif | 5 personnages |
| Difficulté | `Easy` |
| Playstyle | `RPG` |
| Argent | c.0 |
| Faim | malnourri, donc 170/300 `Hunger` |
| Lieu | `The Hub` ou l'une des deux `Waystation Ruins` |
| Prime | aucune |
| Relations | défaut |
| Stats | 1 partout pour tous |
| Équipement | chaque personnage a un `Iron Stick` qualité `Unknown` et un `Cargopants` |
| Inventaire | 2 `Basic First Aid Kit` pour le groupe |

Analyse de départ :

- départ excellent pour apprendre la logique d'escouade
- faible individuellement, mais plus sûr qu'un solo si la gestion est rigoureuse
- particulièrement bon pour répartir les rôles dès les premières heures

### 2.7. Départs recommandés selon objectif

| Objectif | Départ recommandé | Pourquoi |
|---|---|---|
| Première partie équilibrée | `Wanderer` | Lisible, flexible, peu de contraintes |
| Commerce | `The Wandering Trader` | Capital marchand immédiat, animal de bât |
| Fuite / infiltration / survie carcérale | `The Slaves*` | Environnement idéal pour apprendre l'évasion |
| Fondation de base rapide | `The Freedom Seekers` | Ressources, effectif et recherche de départ |
| Campagne très difficile | `Rock Bottom` | Le départ de survie pure par excellence |
| Jeu de groupe sans outpost immédiat | `Nobodies` | Bonne école de micro-gestion d'escouade |
| Campagne diplomatiquement alignée `United Cities` | `Son of a Captain` | Relation +100 immédiate |
| Campagne `Holy Nation` au départ | `Holy Nation Citizen*` | Zone relativement sûre pour un humain |

### 2.8. Erreurs de début classiques selon le scénario choisi

- choisir un départ "difficile" en supposant qu'une bonne micro suffira à compenser l'absence de soins, de nourriture ou de mobilité
- sous-estimer `Malnourished`, qui signifie un départ à **170/300 Hunger**
- oublier qu'une relation initiale très positive ou très négative peut redessiner les routes sûres du début de partie
- traiter un départ avec animal comme un simple bonus de combat alors qu'il s'agit d'abord d'un outil logistique ou d'un investissement à long terme
- croire qu'un départ multi-personnages est automatiquement plus facile, alors qu'il augmente aussi les besoins en nourriture, soins et coordination
- lancer trop tôt un outpost après `The Freedom Seekers` parce que le stock initial semble confortable

### Résumé opérationnel de la Partie 2

| Point clé | À retenir |
|---|---|
| Élément central de création | Le vrai choix fondateur est le `Game Start` |
| Apparence | Très personnalisable, mais sans bonus chiffré documenté ici |
| Restriction de race | Certaines parties l'imposent explicitement |
| Faim initiale | `Malnourished: True` = 170/300 `Hunger` |
| Départ le plus neutre | `Wanderer` |
| Départ commerce | `The Wandering Trader` |
| Départ outpost | `The Freedom Seekers` |
| Départ survie extrême | `Rock Bottom` |
| Départ évasion / furtivité | `The Slaves*` |

---

## Partie 3 - Races et morphologies

> **Portée de cette partie :** documenter les races jouables et les variantes recrutables de `Kenshi`, avec les multiplicateurs d'expérience, les valeurs biologiques ou robotiques, les restrictions d'équipement et les conséquences pratiques sur les rôles d'escouade.

### 3.1. Vue d'ensemble des races jouables

Les **7 races jouables au démarrage** de `Kenshi` sont :

- `Greenlander`
- `Scorchlander`
- `Shek`
- `Hive Prince`
- `Hive Worker Drone`
- `Hive Soldier Drone`
- `Skeleton`

À cela s'ajoutent des variantes **non sélectionnables à la création**, mais pouvant devenir jouables dans certaines circonstances :

- `Southern Hive Prince`
- `Southern Hive Worker Drone`
- `Southern Hive Soldier Drone`
- `P4 Unit`
- `Soldierbot`

#### Logique générale

Une race dans `Kenshi` n'est pas un simple habillage visuel. Elle détermine notamment :

- les multiplicateurs d'XP
- la vitesse de déplacement de combat
- la vitesse de nage ou le comportement sous l'eau
- la faim
- le saignement
- la vitesse de guérison
- le volume de sang ou d'huile
- les points de vie des membres
- les emplacements d'équipement disponibles
- certaines immunités climatiques

### 3.2. Tableau maître des races jouables

Le tableau suivant regroupe les valeurs raciales de référence tirées du comparatif `Races` du wiki, croisées avec les fiches individuelles lorsque celles-ci précisent des restrictions ou cas particuliers.

| Race | Espèce | Combat Move Speed | Bleed rate | Heal rate | Hunger rate | Sang / huile | PV par membre | Tête / chemise / chaussures | Nage |
|---|---|---:|---:|---:|---:|---|---:|---|---|
| `Greenlander` | Human | 1.0 | 1.0 | 1.0 | 1.0 | 75-150 | 100 | oui / oui / oui | multiplicateur 1.0 |
| `Scorchlander` | Human | 1.0 | 0.9 | 1.1 | 0.9 | 75-150 | 100 | oui / oui / oui | multiplicateur 1.0 |
| `Shek` | Shek | 1.0 | 0.9 | 0.8 | 1.25 | 75-150 | 125 | oui / oui / oui | multiplicateur 0.5 |
| `Hive Prince` | Hive | 1.2 | 0.3 | 1.0 | 0.5 | 50 | 80 | limité / limité / non | multiplicateur 1.0 |
| `Hive Worker Drone` | Hive | 1.2 | 0.3 | 1.0 | 0.5 | 50 | tête 125, reste 75 | limité / limité / non | multiplicateur 1.0 |
| `Hive Soldier Drone` | Hive | 1.1 | 0.3 | 1.0 | 0.6 | 50 | tête 200, reste 100 | non / limité / non | multiplicateur 1.0 |
| `Skeleton` | Skeleton | 0.9 | 0.1 | 2.0 | 0 | 100 huile | 200 | non / non / non | vitesse sous l'eau fixe 30 |

#### Lecture pratique du tableau

- `Scorchlander` est le meilleur organique jouable pour la récupération naturelle
- `Shek` est plus résistant en points de vie, mais paie cette solidité par une faim élevée, une nage médiocre et une guérison lente
- les `Hivers` saignent très peu, mangent peu et courent vite, mais leurs membres sont fragiles et leur équipement est limité
- le `Skeleton` ne mange pas, saigne très peu, se répare très vite et ignore la météo, mais souffre de fortes restrictions d'équipement

### 3.3. Multiplicateurs d'expérience par race

#### `Greenlander`

| Bonus | Valeur |
|---|---:|
| `Science` | 1.2 |
| `Farming` | 1.2 |
| `Cooking` | 1.2 |

`Greenlander` n'a **aucune pénalité d'XP**.

#### `Scorchlander`

| Bonus | Valeur |
|---|---:|
| `Weapon Smith` | 1.2 |
| `Stealth` | 1.2 |
| `Dodge` | 1.2 |
| `Athletics` | 1.2 |
| `Armour Smith` | 1.2 |
| `Dexterity` | 1.1 |

| Malus | Valeur |
|---|---:|
| `Labouring` | 0.8 |
| `Farming` | 0.8 |
| `Cooking` | 0.8 |
| `Strength` | 0.9 |

#### `Shek`

| Bonus | Valeur |
|---|---:|
| `Strength` | 1.1 |
| `Toughness` | 1.2 |
| `Melee Attack` | 1.2 |
| `Heavy Weapons` | 1.2 |

| Malus | Valeur |
|---|---:|
| `Dexterity` | 0.8 |
| `Dodge` | 0.8 |
| `Stealth` | 0.8 |
| `Thievery` | 0.8 |
| `Athletics` | 0.8 |
| `Robotics` | 0.8 |
| `Science` | 0.8 |
| `Labouring` | 0.8 |
| `Farming` | 0.8 |

#### `Hive Prince`

| Bonus | Valeur |
|---|---:|
| `Toughness` | 1.2 |
| `Dexterity` | 1.2 |
| `Perception` | 1.2 |
| `Stealth` | 1.2 |
| `Lockpicking` | 1.2 |
| `Thievery` | 1.2 |
| `Athletics` | 1.2 |
| `Field Medic` | 1.2 |
| `Science` | 1.2 |

| Malus | Valeur |
|---|---:|
| `Strength` | 0.8 |
| `Labouring` | 0.8 |

#### `Hive Worker Drone`

| Bonus | Valeur |
|---|---:|
| `Toughness` | 1.2 |
| `Dexterity` | 1.2 |
| `Stealth` | 1.2 |
| `Thievery` | 1.2 |
| `Athletics` | 1.2 |
| `Turrets` | 1.2 |
| `Engineer` | 1.2 |
| `Labouring` | 1.2 |
| `Farming` | 1.2 |

| Malus | Valeur |
|---|---:|
| `Strength` | 0.8 |
| `Science` | 0.8 |
| `Cooking` | 0.8 |

#### `Hive Soldier Drone`

| Bonus | Valeur |
|---|---:|
| `Toughness` | 1.2 |
| `Melee Attack` | 1.2 |

| Malus | Valeur |
|---|---:|
| `Weapon Smith` | 0.8 |
| `Armour Smith` | 0.8 |
| `Engineer` | 0.8 |
| `Farming` | 0.8 |
| `Field Medic` | 0.8 |
| `Perception` | 0.8 |
| `Robotics` | 0.8 |
| `Science` | 0.8 |
| `Cooking` | 0.8 |

#### `Skeleton`

| Bonus | Valeur |
|---|---:|
| `Turrets` | 1.2 |
| `Robotics` | 1.2 |
| `Heavy Weapons` | 1.2 |

| Malus | Valeur |
|---|---:|
| `Thievery` | 0.8 |
| `Stealth` | 0.8 |
| `Dodge` | 0.8 |

### 3.4. `Greenlander`

#### Statut général

`Greenlander` est la race **la plus neutre** du jeu. C'est aussi la seule race jouable sans pénalité d'expérience.

#### Données exactes

| Valeur | Donnée |
|---|---|
| Heal rate | 1.0 |
| Bleed rate | 1.0 |
| Hunger rate | 1.0 |
| Blood | 75-150 |
| Vision range mult | 1.0 |
| Combat Move Speed | 1.0 |
| Vitesse min | 15.659 mph |
| Vitesse max | 26.844 mph |

#### Anatomie

| Membre | PV | Chance d'être touché |
|---|---:|---:|
| Head | 100 | 80 |
| Chest | 100 | 140 |
| Stomach | 100 | 140 |
| Right Arm | 100 | 40 |
| Left Arm | 100 | 80 |
| Right Leg | 100 | 80 |
| Left Leg | 100 | 80 |

#### Équipement

`Greenlander` peut porter tous les types standard de :

- `Headgear`
- `Shirts`
- `Footwear`
- `Legwear`
- `Body Armour`

#### Profil pratique

- excellente race d'apprentissage
- très flexible pour toutes les spécialisations
- particulièrement bonne pour les rôles utilitaires, scientifiques et agricoles grâce à l'absence de malus

### 3.5. `Scorchlander`

#### Statut général

`Scorchlander` est un humain spécialisé dans la mobilité, l'artisanat d'équipement et les approches furtives.

#### Données exactes

| Valeur | Donnée |
|---|---|
| Heal rate | 1.1 |
| Bleed rate | 0.9 |
| Hunger rate | 0.9 |
| Blood | 75-150 |
| Vision range mult | 1.25 |
| Combat Move Speed | 1.0 |
| Vitesse min | 17.896 mph |
| Vitesse max | 26.844 mph |

#### Anatomie

| Membre | PV | Chance d'être touché |
|---|---:|---:|
| Head | 100 | 80 |
| Chest | 100 | 140 |
| Stomach | 100 | 140 |
| Right Arm | 100 | 60 |
| Left Arm | 100 | 80 |
| Right Leg | 100 | 80 |
| Left Leg | 100 | 80 |

#### Équipement

Comme `Greenlander`, `Scorchlander` peut porter tous les types standard de tête, chemise, chaussures, jambes et torse.

#### Profil pratique

- meilleur humain pour `Stealth`
- très bon artisan `Weapon Smith` / `Armour Smith`
- meilleure récupération organique jouable
- moins bon que `Greenlander` pour les chaînes de production agricole ou de travail brut

### 3.6. `Shek`

#### Statut général

Le `Shek` est une race de combat lourde. Son descriptif de jeu parle d'armure naturelle, mais la fiche race précise que cela se traduit en pratique par **+25 PV par membre**, pas par une réduction cachée de dégâts.

#### Données exactes

| Valeur | Donnée |
|---|---|
| Combat Move Speed | 1.0 |
| Bleed rate | 0.9 |
| Heal rate | 0.8 |
| Hunger rate | 1.25 |
| Blood | 75-150 |
| PV par membre | 125 |
| Nage | multiplicateur 0.5 |

#### Équipement

Le `Shek` peut porter :

- `Headgear`
- `Shirts`
- `Footwear`
- `Legwear`
- `Body Armour`

Exception documentée par le wiki pour les casques :

- ne peut pas porter `Cap`
- ne peut pas porter `Hachigane`
- ne peut pas porter `Side-Angle Hachigane`
- ne peut pas porter `Wool Hat`

#### Conséquences pratiques

- plus de PV sur tous les membres
- très bon pour encaisser et progresser en mêlée lourde
- mauvaise race pour la furtivité et les métiers techniques
- nage très pénalisée : le `Shek` est la pire race jouable dans l'eau
- faim élevée : les campagnes avec plusieurs `Shek` demandent une logistique alimentaire plus lourde

### 3.7. `Hive Prince`

#### Statut général

Le `Hive Prince` est la version `Hive` la plus orientée utilité, perception, infiltration et science.

#### Données exactes

| Valeur | Donnée |
|---|---|
| Combat Move Speed | 1.2 |
| Vision range mult | 1.0 |
| Hunger rate | 0.5 |
| Heal rate | 1.0 |
| Bleed rate | 0.3 |
| Blood | 50 |
| Vitesse min | 15.659 mph |
| Vitesse max | 31.318 mph |

#### Anatomie

| Membre | PV | Chance d'être touché |
|---|---:|---:|
| Head | 80 | 80 |
| Chest | 80 | 140 |
| Stomach | 80 | 60 |
| Right Arm | 80 | 40 |
| Left Arm | 80 | 80 |
| Right Leg | 80 | 80 |
| Left Leg | 80 | 80 |

#### Équipement

Le `Hive Prince` :

- peut porter `Legwear`
- peut porter `Body Armour`
- peut porter seulement certains `Headgear`
- peut porter seulement certains `Shirts`
- ne peut pas porter `Footwear`

#### Immunités et usages

- les `Hivers` n'ont pas besoin de protection contre `Acid Rain`
- très bon éclaireur
- excellent voleur / crocheteur
- excellent personnage science et support
- très vulnérable aux pertes de membres à cause des 80 PV généralisés

### 3.8. `Hive Worker Drone`

#### Statut général

Le `Hive Worker Drone` est une race d'outpost et d'utilité extrêmement efficace.

#### Données exactes

| Valeur | Donnée |
|---|---|
| Combat Move Speed | 1.2 |
| Vision range mult | 0.5 |
| Hunger rate | 0.5 |
| Heal rate | 1.0 |
| Bleed rate | 0.3 |
| Blood | 50 |
| Vitesse min | 17.896 mph |
| Vitesse max | 31.318 mph |

#### Anatomie

| Membre | PV | Chance d'être touché |
|---|---:|---:|
| Head | 125 | 80 |
| Chest | 75 | 140 |
| Stomach | 75 | 60 |
| Right Arm | 75 | 40 |
| Left Arm | 75 | 80 |
| Right Leg | 75 | 80 |
| Left Leg | 75 | 80 |

#### Équipement

Le `Hive Worker Drone` :

- peut porter `Legwear`
- peut porter `Body Armour`
- ne peut pas porter `Footwear`
- a un accès limité aux `Headgear`
- a un accès limité aux `Shirts`

Exemples d'exclusions de `Headgear` documentées :

- `Crab Helmet`
- `Flared Helmet`
- `Karuta Zukin`
- `Kusari Zukin`
- `Masked Helmet`
- `Spiked Helmet`
- `Visored Helmet`
- `Hachigane`
- `Side-Angle Hachigane`

Exemples de chemises autorisées documentées :

- `Blackened Chain Hive Shirt`
- `Hiver Chain Shirt`
- `Leather Hive Vest`
- `Rusted Hive Shirt`

#### Immunités et usages

- immunité à l'acide comme les autres `Hivers`
- très bon fermier
- très bon ingénieur
- très bon opérateur de tourelle
- très fragile en combat prolongé malgré sa vitesse
- pire portée visuelle des races jouables documentées : `Vision range mult` 0.5

### 3.9. `Hive Soldier Drone`

#### Statut général

Le `Hive Soldier Drone` est une race de ligne de front simple à comprendre : très bonne base pour le contact, très mauvaise pour les rôles techniques.

#### Données exactes

| Valeur | Donnée |
|---|---|
| Combat Move Speed | 1.1 |
| Vision range mult | 1.0 |
| Hunger rate | 0.6 |
| Heal rate | 1.0 |
| Bleed rate | 0.3 |
| Blood | 50 |
| Vitesse min | 15.659 mph |
| Vitesse max | 29.081 mph |

#### Anatomie

| Membre | PV | Chance d'être touché |
|---|---:|---:|
| Head | 200 | 80 |
| Chest | 100 | 140 |
| Stomach | 100 | 60 |
| Right Arm | 100 | 40 |
| Left Arm | 100 | 80 |
| Right Leg | 100 | 80 |
| Left Leg | 100 | 80 |

#### Équipement

Le `Hive Soldier Drone` :

- peut porter `Legwear`
- peut porter `Body Armour`
- peut porter seulement certains `Shirts`
- ne peut pas porter `Footwear`
- ne peut pas porter `Headgear`

#### Immunités et usages

- immunité à l'acide comme les autres `Hivers`
- excellente tête à 200 PV
- très bon candidat mêlée simple
- mauvais scientifique, roboticien, soigneur et artisan
- très exposé aux environnements exigeant une protection de tête, notamment `Dust Storms` et `Gas`

### 3.10. `Skeleton`

#### Statut général

Le `Skeleton` est la race la plus atypique du jeu. Il ne mange pas, ne saigne presque pas, ignore la météo et dispose de 200 PV sur tous les membres.

#### Données exactes

| Valeur | Donnée |
|---|---|
| Combat Move Speed | 0.9 |
| Vision range mult | 1.25 |
| Hunger rate | 0 |
| Heal rate | 2.0 |
| Bleed rate | 0.1 |
| Oil | 100 |
| Vitesse min | 15.659 mph |
| Vitesse max | 24.607 mph |
| Sous l'eau | vitesse fixe 30, la stat `Swimming` n'est pas utilisée pour se déplacer |

#### Anatomie

| Membre | PV | Chance d'être touché |
|---|---:|---:|
| Head | 200 | 80 |
| Chest | 200 | 140 |
| Stomach | 200 | 80 |
| Right Arm | 200 | 60 |
| Left Arm | 200 | 80 |
| Right Leg | 200 | 80 |
| Left Leg | 200 | 80 |

#### Équipement

Le `Skeleton` :

- peut porter `Legwear`
- peut porter `Body Armour`
- ne peut pas porter `Headgear`
- ne peut pas porter `Shirts`
- ne peut pas porter `Footwear`

#### Immunités et usages

- immunité à **tous** les `Weather Effects`
- pas de nourriture à fournir
- très forte résilience structurelle
- excellente race défensive pour un outpost
- excellente race `Heavy Weapons`, `Turrets`, `Robotics`
- mauvaise race pour `Stealth`, `Thievery` et `Dodge`

### 3.11. Variantes recrutables non sélectionnables au départ

#### `Southern Hive`

Les variantes `Southern Hive Prince`, `Southern Hive Worker Drone` et `Southern Hive Soldier Drone` ne sont pas sélectionnables à la création, mais sont listées par le wiki comme pouvant devenir jouables dans certaines circonstances.

En pratique :

- elles restent des variantes `Hive`
- elles conservent la logique générale `Hive` de faible saignement, faible faim, vitesse élevée et restrictions d'équipement
- elles ne doivent pas être confondues avec les `Western Hive` du créateur de personnage

#### `P4 Unit`

Le `P4 Unit` est une variante `Skeleton` non sélectionnable au départ. Le tableau `Races` lui attribue notamment :

- `Combat Move Speed` 0.9
- `Bleed rate` 0.1
- `Heal rate` 3.0
- aucune faim
- 200 PV par membre
- aucune `Headgear`, aucune `Shirt`, aucune `Footwear`

Son profil d'XP est plus orienté science, soins de terrain, ingénierie, robotique et artisanat que le `Skeleton` standard.

#### `Soldierbot`

Le `Soldierbot` est l'autre variante `Skeleton` jouable dans certaines circonstances. Le tableau `Races` lui attribue notamment :

- `Combat Move Speed` 0.9
- `Bleed rate` 0.1
- `Heal rate` 3.0
- aucune faim
- 200 PV par membre
- aucune `Headgear`, aucune `Shirt`, aucune `Footwear`

Son profil est plus martial que technique, avec notamment :

- `Perception` 1.2
- `Dodge` 0.8
- `Martial Arts` 0.8
- `Field Medic` 0.8

### 3.12. Compatibilité race x rôle

| Rôle | Meilleures races pratiques | Raisons principales |
|---|---|---|
| Tank mêlée | `Shek`, `Skeleton`, `Hive Soldier Drone` | gros PV, bon `Toughness`, profil frontal |
| Éclaireur | `Scorchlander`, `Hive Prince`, `Hive Worker Drone` | vitesse, `Athletics`, discrétion |
| Voleur / infiltrateur | `Scorchlander`, `Hive Prince`, `Hive Worker Drone` | `Stealth`, `Thievery`, `Lockpicking`, faim basse |
| Tireur / perception | `Hive Prince`, `Scorchlander`, `Skeleton` | `Perception` utile ou bonne vision selon race |
| Fermier / ouvrier | `Greenlander`, `Hive Worker Drone` | `Farming`, `Labouring`, absence de malus lourds |
| Scientifique | `Greenlander`, `Hive Prince`, `P4 Unit` | bonus `Science` et/ou profil technique |
| Roboticien | `Skeleton`, `P4 Unit` | bonus `Robotics`, logique de réparation mécanique |
| Tourellier | `Hive Worker Drone`, `Skeleton` | bonus `Turrets` |
| Arts martiaux | `Greenlander`, `Scorchlander`, `Hive Prince` | pas de malus lourds comparables à `Shek` ou `Skeleton` |

### 3.13. Synergies raciales dans une escouade mixte

Une escouade mixte est souvent plus forte qu'une escouade mono-race.

#### Composition très polyvalente

- 1 `Shek` ou 1 `Skeleton` en front line
- 1 `Hive Prince` en éclaireur / voleur / soigneur
- 1 `Hive Worker Drone` en ingénieur / fermier / tourellier
- 1 `Greenlander` ou `Scorchlander` en rôle flexible d'artisan ou combattant secondaire

#### Pourquoi ce mélange fonctionne bien

- le `Skeleton` ou le `Shek` absorbe le contact
- le `Hive Prince` couvre la discrétion, la vitesse et la médecine de terrain
- le `Hive Worker Drone` optimise le travail utilitaire
- l'humain comble les manques sans subir de restrictions d'équipement trop lourdes

#### Limites d'une escouade mono-race

- trop de `Shek` : pression alimentaire élevée et mauvaise nage
- trop de `Hivers` : fragilité des membres et fortes restrictions d'équipement
- trop de `Skeletons` : restrictions d'armure, soins robotiques spécifiques, discrétion moyenne à mauvaise
- trop de `Greenlanders` : aucune faiblesse majeure, mais pas de spécialisation extrême

### Résumé opérationnel de la Partie 3

| Point clé | À retenir |
|---|---|
| Race la plus neutre | `Greenlander` |
| Meilleur humain furtif / artisan | `Scorchlander` |
| Meilleur frontliner organique brut | `Shek` |
| Meilleur support furtif / science `Hive` | `Hive Prince` |
| Meilleur utilitaire d'outpost | `Hive Worker Drone` |
| `Hive` le plus simple pour la mêlée | `Hive Soldier Drone` |
| Race la plus autonome logiquement | `Skeleton` |
| Pire nageur jouable | `Shek` |
| Race la plus restreinte en équipement | `Skeleton` |
| Race la plus flexible sans malus d'XP | `Greenlander` |

---

## Partie 4 - Attributs, compétences et progression

> **Portée de cette partie :** expliquer la feuille de statistiques de `Kenshi`, les catégories de compétences, les formules exactes connues, les multiplicateurs d'expérience et les règles de progression qui gouvernent le combat, le déplacement, la survie, l'artisanat et la furtivité.

### 4.1. Structure complète de la feuille de statistiques

Le panneau `Stats` regroupe les statistiques en **7 grandes catégories** :

| Catégorie | Contenu |
|---|---|
| `Attributes` | `Strength`, `Dexterity`, `Toughness`, `Perception` |
| `Weapon Skills` | `Katanas`, `Sabres`, `Hackers`, `Heavy Weapons`, `Blunt`, `Polearms` |
| `Combat Skills` | `Melee Attack`, `Melee Defence`, `Martial Arts`, `Dodge` |
| `Thievery Skills` | `Stealth`, `Thievery`, `Lockpicking`, `Assassination` |
| `Athletic Skills` | `Athletics`, `Swimming` |
| `Science Skills` | `Science`, `Engineer`, `Field Medic`, `Robotics` |
| `Trade Skills` | `Cooking`, `Farming`, `Labouring`, `Crossbow Smith`, `Armour Smith`, `Weapon Smith` |

#### Règle générale de progression

Une statistique monte en réalisant une action qui dépend réellement de cette statistique :

- courir pour `Athletics`
- nager pour `Swimming`
- miner ou travailler pour `Labouring`
- frapper avec une catégorie d'arme pour la compétence d'arme correspondante
- soigner pour `Field Medic`
- combattre à mains nues pour `Martial Arts`

#### Ce que montre l'interface

En survolant une statistique dans le panneau, le jeu affiche :

- sa description
- son pourcentage d'expérience vers le niveau suivant
- les modificateurs temporaires ou équipement selon les cas

### 4.2. Les 4 attributs principaux

| Attribut | Rôle principal |
|---|---|
| `Strength` | capacité de port, maniement des armes lourdes, dégâts contondants, dégâts des arts martiaux |
| `Dexterity` | vitesse d'attaque, vitesse de blocage, cadence et rechargement à distance, dégâts tranchants |
| `Toughness` | résistance aux dégâts, point de KO, dégradation des blessures, survie générale |
| `Perception` | précision à distance, surtout sur cibles éloignées ou mobiles |

### 4.3. `Strength`

#### Effets exacts

Le wiki attribue à `Strength` les effets suivants :

- capacité de charge maximale
- vitesse d'attaque avec armes lourdes ou insuffisamment maîtrisées
- dégâts `Blunt`
- dégâts des `Martial Arts`
- capacité à porter quelqu'un sans trop s'effondrer en mobilité
- résistance ou capacité à se libérer de certaines tentatives de kidnapping

#### Formules exactes

| Élément | Formule / règle |
|---|---|
| Capacité de charge | `15 + Strength` |
| Sang des `Human` / `Shek` | `75 + Strength x 0.75` |
| Force requise d'une arme | `max(40 x dégâts blunt de l'arme, poids de l'arme)` |
| Force requise des `Martial Arts` | `80% du niveau de Martial Arts` |

#### Conséquence critique sur les armes

Toutes les armes ont une exigence de `Strength`. Si la force requise n'est pas atteinte, la vitesse de combat est lourdement pénalisée.

Le wiki précise :

- pénalité maximale de `Combat Speed` : **-47.5%**
- cette pénalité maximale est atteinte à très faible `Strength` relative, typiquement `20 STR ou moins` par rapport au besoin

#### Faim et `Strength`

Le wiki donne une pénalité très forte de malnutrition sur la force :

- pour chaque point de `Hunger` sous `200`, `Strength` subit **-0.9%**
- plafond à `100 Hunger`, soit jusqu'à **-90% Strength**

C'est une mécanique majeure : la faim détruit bien plus la force que la dextérité.

#### Gain d'XP de `Strength`

Le wiki distingue deux grands modes d'entraînement.

##### En déplacement

- l'XP de force monte en se déplaçant chargé
- à **70% d'Encumbrance**, on atteint **25% Strength XP**
- porter un corps ou un personnage peut pousser ce gain à **50%**
- porter quelqu'un ajoute **30 de poids**

Important :

- le poids du personnage porté **n'ajoute pas** de bonus de gain de force
- seul l'acte de porter et l'encombrement comptent

##### En combat

- chaque coup porté donne de l'XP `Strength`, même s'il est bloqué
- un bloc réussi donne **40%** de l'XP qu'aurait donnée une touche
- prendre un coup sans bloquer donne **10%** de l'XP d'une touche
- avec les `Martial Arts`, l'XP `Strength` gagnée en combat est égale au **% d'Encumbrance**

Exemple :

- à `100% Encumbrance`, un coup en `Martial Arts` donne un gain équivalent à `100% STR XP`

##### Arme surdimensionnée

Le wiki précise aussi :

- utiliser une arme dont la force requise dépasse votre `Strength` de **20 niveaux** donne environ **110% STR XP par swing**

### 4.4. `Dexterity`

#### Effets exacts

`Dexterity` agit sur :

- vitesse d'attaque
- vitesse de blocage
- vitesse de rechargement des `Crossbows` et `Turrets`
- cadence de tir
- dégâts `Cut`

Le wiki précise explicitement :

- `Dexterity` **n'augmente pas** les dégâts des `Martial Arts`
- elle n'affecte que la vitesse d'attaque à mains nues

#### Formule connue

| Élément | Valeur |
|---|---|
| Gain de vitesse d'attaque | `+0.00228` attack speed par niveau |
| Cap vitesse d'attaque | `1.2x` |
| Cap vitesse de blocage | `4.0x` |

#### XP de `Dexterity`

Le gain d'XP dépend de deux choses :

1. la logique `Stronger Opponent Logic`
2. la part de dégâts `Cut` dans les dégâts totaux de l'arme

Formule de ratio :

`Cut damage / (Cut damage + Blunt damage)`

Exemples explicités par le wiki :

- une `Katana` purement tranchante donne un ratio de `1.0`
- une arme sans dégâts `Cut` ne donne **aucune** XP `Dexterity`
- les `Martial Arts` sont traités comme si le ratio valait toujours `1.0`

Conséquence pratique :

- les armes rapides avec forte part `Cut` montent très bien `Dexterity`
- les armes pauvres en `Cut` montent surtout d'autres compétences

#### Pénalités de `Dexterity`

Le wiki documente plusieurs pénalités exactes :

| Cause | Pénalité |
|---|---|
| bras sous 0 HP ou perdu | `-34% Strength/Dexterity` |
| `Hunger` sous 200 | `-0.2% Dexterity` par point |
| blessure bras gauche / droit | `-0.6% Dexterity` par 1% de santé manquante |
| blessure `Chest` / `Stomach` | `-0.6% Dexterity` par 1% de santé manquante sur la zone la plus atteinte |

#### Bonus documentés

Armures :

- `Ninja Rags` : `1.10x Dexterity`
- `Assassin's Rags` : `1.20x Dexterity`

Bonus général :

- sans vêtements, armure ni sac à dos : **+10% Dexterity**
- une lanterne ne retire pas ce bonus

Robot limbs documentés :

- `Thief's Arm (right)` jusqu'à `+20%`
- `Steady Arm (left)` jusqu'à `+20%`
- `Skeleton Arm` jusqu'à `+25%`
- `KLR Series Arm` jusqu'à `+10%`

Les bonus étant multiplicatifs, deux membres identiques ne s'additionnent pas linéairement.

### 4.5. `Toughness`

#### Effets exacts

`Toughness` détermine :

- la résistance aux dégâts
- la vitesse de détérioration des blessures
- le point de KO
- la durée d'inconscience
- la résistance aux KO furtifs
- les dégâts des `Martial Arts`

#### Formules exactes du wiki

| Élément | Formule |
|---|---|
| `Damage Resistance (%)` | `-65 + (Toughness x 1.3)` |
| `KO point` | `-10 - (0.75 x Toughness)` |
| `Wound Degeneration Speed` | `1.7 - (0.0167 x Toughness)` |

#### Bornes données par le wiki

- `Damage Resistance` : minimum `-65%`, maximum `65%`
- à `0 Toughness`, le personnage subit **plus** de dégâts
- jusqu'à environ `50 Toughness`, on reste dans une zone où le personnage peut encore prendre des dégâts majorés par rapport à un combattant endurci
- à `100 Toughness`, le `KO point` atteint `-85`
- à `100 Toughness`, la dégradation des blessures tombe à environ `0.03x`

#### XP de `Toughness`

Le wiki donne les règles suivantes :

- l'XP dépend des dégâts reçus relativement à votre niveau de `Toughness`
- les dégâts absorbés par l'armure ou la résistance comptent quand même pour ce calcul d'XP
- à `+10 dégâts` au-dessus de votre niveau de `Toughness`, vous gagnez `x2 XP`
- à `+50 dégâts`, vous gagnez `x6 XP`
- à `25 dégâts ou plus` sous votre niveau de `Toughness`, vous tombez à `x0.1 XP`

Le jeu donne aussi de la `Toughness` quand on se relève au lieu de rester à faire le mort, ce qui en fait une statistique de survie qui progresse en acceptant le risque.

### 4.6. `Perception`

#### Effets exacts

`Perception` gouverne la précision avec les armes à distance, surtout contre :

- les cibles éloignées
- les cibles en mouvement

#### Entraînement

Le wiki indique que `Perception` se monte en utilisant :

- `Crossbows`
- `Turrets`

#### Modificateurs documentés

- pendant une `Dust Storm`, `Perception` est réduite jusqu'à **-20%**

Exemples d'équipement donnant de la `Perception` :

- `Straw Hat` `+6`
- `Sandogasa` `+6`
- `Rattan Hat` `+4`
- `Iron Hat` `+4`
- `Square Goggles` `+2`
- `Ashland Hat` `+4`
- `Ashlander Stormgoggles` `+4`

### 4.7. Compétences de combat : rôle mécanique

| Compétence | Rôle |
|---|---|
| `Melee Attack` | chance d'attaquer et de passer la défense adverse, légère hausse de vitesse d'attaque |
| `Melee Defence` | chance de bloquer, vitesse de blocage |
| `Dodge` | esquive quand on est non armé ou en état de stumble |
| `Martial Arts` | toucher à mains nues, accès aux techniques, vitesse et dégâts à mains nues |

### 4.8. `Melee Attack`

#### Effets exacts

Le wiki détaille plusieurs formules importantes :

| Effet | Valeur |
|---|---|
| 1 point d'attaque au-dessus de l'ennemi | `+2.5%` aux odds d'être l'attaquant du prochain échange |
| 1 point d'attaque au-dessus de la défense ennemie | `-1.5%` à la chance de blocage adverse à partir d'une base de 70% |
| 1 point d'attaque sous la défense ennemie | `+1.2%` à la chance de blocage adverse |
| gain de vitesse d'attaque | `+0.00152` par niveau |

Le gain sur la fréquence d'attaque suit une logique d'odds, donc chaque point supplémentaire a un rendement relatif décroissant à très grand écart.

#### Entraînement passif limité

Le wiki rappelle que les mannequins montent `Melee Attack` jusqu'à :

- `Mk1` : niveau 5
- `Mk2` : niveau 10
- `Mk3` : niveau 15

#### XP et `Stronger Opponent Logic`

Pour `Melee Attack` :

- chaque niveau **au-dessus** de la défense adverse retire **4% XP**
- minimum pratique à **10% XP** atteint à `22.5 niveaux` au-dessus
- chaque niveau **en dessous** de la défense adverse ajoute **10% XP**
- maximum à **600% XP** atteint à `50 niveaux` en dessous

Quand une attaque est bloquée :

- `Melee Attack` ne reçoit que **50%** de l'XP d'une touche réussie

### 4.9. `Melee Defence`

#### Effets exacts

`Melee Defence` est la compétence de blocage en combat armé.

Le wiki précise :

- un personnage armé **bloque** au lieu d'esquiver
- un personnage sans arme **esquive** au lieu de bloquer
- le blocage ne remplace pas l'esquive lorsqu'on est en `stumble`, où une tentative d'esquive peut quand même se produire

#### Seuil de blocage maximal

Le wiki indique :

- chance maximale de blocage : **95%**
- atteinte quand votre `Melee Defence` est au moins **21 niveaux** au-dessus de l'`Attack` adverse

#### XP de défense

Le wiki et `Stronger Opponent Logic` indiquent :

- la défense compare votre `Melee Defence` au `Melee Attack` adverse, ou à son `Martial Arts` s'il est non armé
- rater un bloc donne **8x** l'XP d'un bloc réussi

Conséquence pratique :

- on monte très vite la défense en survivant à des ennemis qui frappent plus fort que soi

### 4.10. `Dodge`

#### Effets exacts

`Dodge` s'applique :

- en combat non armé
- lorsqu'un personnage est frappé pendant un `stumble`

#### Seuil maximal

Le wiki donne :

- chance maximale d'esquive : **95%**
- atteinte quand `Dodge` dépasse l'attaque adverse de **21 niveaux**

#### Pénalités majeures

Le wiki insiste sur l'impact de l'encombrement :

- `Dodge` est réduit de **1% par 1% Encumbrance**
- pénalité maximale : **-60% Dodge** à `60% Encumbrance`

Le wiki ajoute aussi :

- l'XP `Dodge` est réduite d'un pourcentage égal au `% d'Encumbrance`

Exemple :

- à `50% Encumbrance`, vous ne gagnez que `50%` de l'XP `Dodge`

#### XP

Selon le wiki :

- se faire toucher donne environ **2x** l'XP d'une esquive réussie

### 4.11. `Martial Arts`

#### Effets exacts

`Martial Arts` détermine :

- la probabilité de toucher à mains nues
- les techniques disponibles
- la fréquence des attaques
- les dégâts
- la réduction des blessures de recul sur les mains / membres

#### Particularités majeures

- les `Martial Arts` ont la plus forte sortie de dégâts théorique du jeu
- la portée est très courte
- les animations ouvrent souvent le combattant aux coups extérieurs
- le combat à mains nues provoque du **recoil damage** chez les organiques

#### Force requise

Le wiki précise :

- `Strength` requise = **80% du niveau de `Martial Arts`**

Si cette force n'est pas atteinte, la vitesse d'attaque chute comme avec une arme trop lourde.

#### Formule de dégâts

Pour une attaque de puissance `100`, le wiki donne :

`(2.5 + 0.075 x MA) + (2.5 + 0.075 x MA) x (0.1 x Strength) + (2.5 + 0.075 x MA) x (0.08 x Toughness)`

Le wiki précise aussi :

- les non-`Skeletons` infligent seulement **0.6x dégâts** aux unités robotiques à mains nues
- les `Skeletons` infligent leurs dégâts complets aux cibles robotiques
- `Dexterity` n'augmente que la vitesse d'attaque, pas les dégâts à mains nues

#### Recoil damage

Le wiki documente les règles suivantes :

- frapper du `cloth` / `leather` : recul léger
- frapper du `chain` : recul `stun` + `cut`
- frapper du `metal plates` ou un `Skeleton` : recul plus élevé
- les non-`Skeletons` éliminent ce recul à **200 cumulés** entre `Martial Arts` + `Toughness`, ou avec des membres robotiques, ou avec une protection de poing suffisante
- les `Skeletons` ne subissent pas de recul

#### Techniques

Le wiki donne plusieurs paliers de techniques utiles :

- `Bad Punch` au très bas niveau
- `Kicklow` à partir de 5
- `Shotei` à partir de 15
- `Double Strike` à partir de 25
- `Jump Kick` à partir de 30
- `Mega Kick` à partir de 45
- `Jump Knee Strike` à partir de 55

#### Bonus / malus contextuels

- combattre en intérieur donne **+8 `Martial Arts`**
- l'encombrement réduit `Martial Arts` de **0.8% par 1% Encumbrance**
- à `100% Encumbrance`, cela donne **-80% Martial Arts**

### 4.12. Compétences d'armes

Les compétences d'armes augmentent en combattant avec la classe d'arme concernée :

- `Katanas`
- `Sabres`
- `Hackers`
- `Heavy Weapons`
- `Blunt`
- `Polearms`

#### Rôle général

Le wiki les décrit comme des compétences qui gouvernent principalement les dégâts et l'efficacité avec leur famille d'armes.

#### XP et logique commune

Les compétences d'armes sont affectées par `Stronger Opponent Logic` :

- leur niveau est comparé à la défense ennemie ou à son `Martial Arts` s'il est non armé
- si votre coup est bloqué, vous ne recevez que **40%** de l'XP d'une touche réussie

### 4.13. Compétences athlétiques : `Athletics` et `Swimming`

#### `Athletics`

Le wiki précise :

- `Athletics` augmente la vitesse de course
- l'XP est gagnée en se déplaçant **sur terre**
- la vitesse réelle n'entre pas dans le calcul d'XP
- il faut rester sur l'icône de déplacement **course** pour un gain optimal
- l'encombrement réduit l'`Athletics XP %`

Conséquence pratique :

- pour monter `Athletics`, il faut être léger
- pour monter `Strength`, il faut être chargé

Ce sont donc deux entraînements qui se concurrencent directement.

#### `Swimming`

Le wiki donne la formule :

`Swim Speed = 6 + Swimming Level x Swim Speed Multiplier x 0.38`

Cas particuliers importants :

- les `Skeletons` se déplacent sous l'eau à vitesse fixe `30`
- les `Shek` ont un multiplicateur de nage de `0.5`
- les `Humans` et `Hivers` sont à `1.0`

### 4.14. Compétences de science et de commerce : progression utile

Le wiki donne deux formules utiles :

| Compétence | Formule de vitesse |
|---|---|
| `Field Medic` | `3 + 0.42 x Field Medic` |
| `Robotics` | `3 + 0.42 x Robotics` |

Autres effets documentés :

- `Science` détermine la vitesse de recherche et le `Prospecting`
- `Engineer` détermine la vitesse de construction et de réparation de structures
- `Labouring` détermine la vitesse de travail manuel, minage et raffinage compris
- `Farming` détermine la vitesse de récolte et le rendement
- `Weapon Smith`, `Armour Smith`, `Crossbow Smith` déterminent vitesse et qualité de fabrication

### 4.15. `Stronger Opponent Logic` : la règle clé de l'XP de combat

Cette logique est essentielle pour comprendre pourquoi certaines méthodes d'entraînement sont rapides et d'autres extrêmement lentes.

#### Plage de multiplicateur

Le wiki donne :

- **x0.1** à `22.5 niveaux` au-dessus de l'opposant
- **x6.0** à `50 niveaux` en dessous

Autrement dit :

- battre beaucoup plus faible que soi rapporte presque rien
- se battre plus faiblement équipé ou avec des malus contre meilleur que soi rapporte énormément

#### Compétences affectées

Le wiki liste notamment :

- `Sabres`
- `Polearms`
- `Katanas`
- `Heavy Weapons`
- `Hackers`
- `Blunt`
- `Dexterity`
- `Dodge`
- `Martial Arts`
- `Melee Defense`
- `Melee Attack`

#### Paires de comparaison utilisées

| Stat gagnée | Stat comparée chez l'attaquant | Stat opposée chez l'ennemi |
|---|---|---|
| `Melee Attack` | `Melee Attack` | `Melee Defence` ou `Martial Arts` si non armé |
| `Melee Defence` | `Melee Defence` | `Melee Attack` ou `Martial Arts` si non armé |
| `Martial Arts` | `Martial Arts` | `Melee Defence` ou `Martial Arts` |
| `Dodge` | `Dodge` | `Melee Attack` ou `Martial Arts` |
| Compétence d'arme | compétence d'arme | `Melee Defence` ou `Martial Arts` |
| `Dexterity` | `Melee Attack` ou `Martial Arts` | `Melee Defence` ou `Martial Arts` |

#### Modificateurs pris en compte par cette logique

Le wiki précise que la comparaison utilise en général le **niveau modifié**, donc les malus / bonus comptent :

- pénalités d'armure
- pénalités de sac à dos
- pénalités météo
- bonus / malus indoor
- modificateurs propres aux armes
- malus d'encombrement sur `Martial Arts`

Exemples concrets documentés :

- un `Large Backpack` donnant `-10 attack/defense`
- une arme à bonus d'attaque réduit l'XP obtenue
- une arme à malus d'attaque augmente l'XP obtenue
- une `Dust Storm` peut donner jusqu'à `-10 Attack/Martial Arts`

#### Bonus de surnombre

Le wiki précise :

- être en infériorité numérique donne **+10% XP** par ennemi supplémentaire au-dessus du 1 contre 1
- plafond : `1 v 8+` pour un multiplicateur maximal de **1.666...x**

### 4.16. `Encumbrance` : pénalités exactes

`Encumbrance` est central parce qu'il relie directement :

- la vitesse
- la faim
- `Dodge`
- `Martial Arts`
- `Combat Speed`
- l'entraînement de `Strength`

#### Formule de base

Le wiki donne :

- poids maximal de base = `Strength + 15`
- porter un corps = `30` de poids

#### Pénalités exactes

| Effet | Pénalité |
|---|---|
| `Dodge` | `-1%` par `1% Encumbrance`, max `-60%` à 60% |
| Vitesse de déplacement | `-1%` par `1% Encumbrance`, max `-100%` à 100% |
| `Hunger Rate` | `+0.007` par `1% Encumbrance`, max `+0.7x` à 100% |
| `Martial Arts` | `-0.8%` par `1% Encumbrance`, max `-80%` à 100% |
| `Combat Speed` | `-0.235%` par `1% Encumbrance`, max `-23.5%` à 100% |

#### États documentés

Le wiki liste les états suivants :

- `Weightless` : moins de `120%`
- `Lightweight` : `120%` à `150%`
- `Moderate` : `150%` à `200%`

### 4.17. Comment lire correctement les statistiques modifiées

Dans `Kenshi`, ce ne sont pas seulement les niveaux bruts qui comptent. Les gains et les performances effectives dépendent aussi :

- de la faim
- de l'état des membres
- du sac à dos
- de l'armure
- du lieu intérieur / extérieur
- de la météo
- de l'arme active

Le wiki précise même que, pour `Melee Attack` et `Melee Defence`, quand une valeur est affichée négativement à cause d'un sac ou d'une armure, c'est cette **valeur modifiée** qui sert au calcul d'XP via `Stronger Opponent Logic`.

### 4.18. Lecture stratégique de la progression

#### Les oppositions fondamentales

| Si vous cherchez à monter... | Il faut généralement... | Mais cela pénalise... |
|---|---|---|
| `Strength` | se charger / porter quelqu'un / utiliser une arme exigeante | `Athletics`, `Dodge`, fuite |
| `Athletics` | courir léger | `Strength` passive |
| `Dexterity` | arme rapide à forte part `Cut` | dégâts bruts par coup |
| `Toughness` | accepter de prendre des coups | sécurité |
| `Martial Arts` | se battre non armé, souvent avec malus | survie |
| `Melee Attack` / `Defence` | se battre contre plus fort ou avec malus contrôlés | stabilité du combat |

#### Conclusion mécanique

La progression dans `Kenshi` n'est pas une simple accumulation linéaire. Le jeu pousse constamment le joueur à arbitrer entre :

- sécurité et vitesse d'XP
- mobilité et charge
- protection et apprentissage
- puissance immédiate et optimisation long terme

### Résumé opérationnel de la Partie 4

| Point clé | À retenir |
|---|---|
| Capacité de charge | `15 + Strength` |
| Exigence de force d'une arme | `max(40 x blunt, poids)` |
| Exigence de force des `Martial Arts` | `80%` du niveau de `Martial Arts` |
| Malnutrition | détruit surtout `Strength`, beaucoup moins `Dexterity` |
| `Toughness` | donne DR, recule le point de KO et ralentit la détérioration des blessures |
| `Dexterity` | dépend fortement du ratio `Cut / total damage` |
| `Melee Attack` / `Defence` | progressent surtout contre plus fort via `Stronger Opponent Logic` |
| `Dodge` | s'effondre avec l'encombrement |
| `Athletics` vs `Strength` | l'un demande d'être léger, l'autre d'être lourd |
| `Encumbrance` | pénalise vitesse, `Dodge`, `Martial Arts`, `Combat Speed` et augmente la faim |

---

## Partie 5 - Santé, blessures et survie

> **Portée de cette partie :** documenter la structure de santé des personnages, les types de dégâts, les états d'inconscience, le saignement, la faim, les lits, les soins de base, la perte de membres et les principaux risques environnementaux qui conditionnent la survie dans `Kenshi`.

### 5.1. Anatomie fonctionnelle d'un personnage

Chaque personnage humanoïde de `Kenshi` est découpé en **7 zones de santé** :

- `Head`
- `Chest`
- `Stomach`
- `Left Arm`
- `Right Arm`
- `Left Leg`
- `Right Leg`

Chaque zone possède :

- un total de points de vie propre à la race
- une probabilité d'être touchée
- un état de dégâts séparé

Le système ne se résume donc pas à une barre de vie globale. Deux personnages ayant la même santé "générale" peuvent être dans des situations radicalement différentes selon que les dégâts touchent :

- un membre locomoteur
- un bras
- la tête
- la poitrine
- l'estomac

### 5.2. Points de vie par membre selon la race jouable

Les valeurs complètes ont déjà été détaillées dans la Partie 3, mais voici le rappel synthétique des races jouables vanilla :

| Race | Head | Chest | Stomach | Bras | Jambes |
|---|---:|---:|---:|---:|---:|
| `Greenlander` | 100 | 100 | 100 | 100 | 100 |
| `Scorchlander` | 100 | 100 | 100 | 100 | 100 |
| `Shek` | 125 | 125 | 125 | 125 | 125 |
| `Hive Prince` | 80 | 80 | 80 | 80 | 80 |
| `Hive Worker Drone` | 125 | 75 | 75 | 75 | 75 |
| `Hive Soldier Drone` | 200 | 100 | 100 | 100 | 100 |
| `Skeleton` | 200 | 200 | 200 | 200 | 200 |

#### Répartition des impacts

La probabilité de toucher une zone n'est pas uniforme.

Exemples importants :

- chez les humains, `Chest` et `Stomach` sont très souvent touchés
- chez les `Hivers`, la `Chest` est particulièrement exposée
- chez le `Hive Worker Drone`, les membres sont très fragiles malgré une tête renforcée
- chez le `Skeleton`, tous les membres sont très durables, mais l'absence de saignement classique ne supprime pas le risque de mise hors combat

### 5.3. Les grands types de dégâts

Le wiki distingue plusieurs formes de dégâts importantes pour la survie :

| Type | Effet principal |
|---|---|
| `Cutting Damage` | inflige des blessures saignantes et peut empirer avec le temps |
| `Pierce Damage` | forme de dégâts tranchants surtout liée aux projectiles et à de nombreuses créatures |
| `Stun Damage` | dégâts contondants, ne provoquent pas de saignement, guérissent seuls |
| `Wear and Tear Damage` | usure structurelle des `Skeletons` et membres robotiques |

### 5.4. `Cutting Damage` et saignement

#### Effet central

Quand un personnage reçoit des dégâts `Cut` :

- la zone touchée perd des PV
- le personnage saigne
- si la blessure dépasse un certain seuil, elle peut empirer sans traitement

Le wiki précise :

- si les dégâts `Cut` dépassent **20% des PV max** de la zone, ou si la zone a une santé bandée négative, la blessure peut se dégrader avec le temps

#### Wound degeneration

Le rythme de détérioration dépend de `Toughness`, mais il existe aussi deux règles de survie très importantes :

- la dégénérescence n'est **pas active** quand on est couché dans n'importe quel type de lit
- la plupart des animaux n'en souffrent pas tant qu'ils restent conscients

#### Conséquence pratique

Un personnage peut donc :

- survivre à l'impact initial
- s'effondrer ensuite par aggravation des coupures
- mourir faute de bandages même après la fin du combat

### 5.5. `Pierce Damage`

Le wiki présente les dégâts `Pierce` comme une forme de dégâts tranchants très liée :

- aux `Crossbows`
- à de nombreuses attaques animales

Caractéristiques :

- ils provoquent énormément de saignement
- ils sont fortement contrés par l'armure, surtout la `Harpoon Resistance`

Le wiki donne l'exemple suivant :

- une partie de dégâts `Harpoon` au-delà de la résistance devient du vrai `Cut`
- la part mitigée peut être convertie en `Stun` selon la `Cut Efficiency`

Conséquence pratique :

- un personnage peut paraître avoir "pris peu de dégâts visibles" tout en ayant reçu du `Stun`
- les projectiles restent particulièrement dangereux pour les races organiques mal protégées

### 5.6. `Stun Damage`

Les dégâts `Stun` :

- ne causent pas de saignement
- n'ont pas besoin d'être bandés
- guérissent seuls

Ils représentent principalement :

- les dégâts contondants
- une partie des dégâts convertis par l'armure
- certains effets environnementaux

Le piège classique est de croire qu'un personnage "va bien" parce qu'il ne saigne pas, alors qu'il est en réalité sur le point de tomber inconscient sous l'accumulation de `Stun`.

### 5.7. `Wear and Tear` des `Skeletons` et des prothèses

Les `Skeletons` et les membres robotiques prennent une usure structurelle spécifique.

#### Règle exacte

Le wiki donne :

- `Wear damage = 4% des dégâts subis`

Cette usure :

- réduit la santé maximale de la zone touchée
- n'est **pas** un dégât supplémentaire séparé
- ne se répare **pas** avec les kits classiques
- se corrige via `Skeleton Repair Bed`

Exemple donné par le wiki :

- si un `Skeleton` subit `200` dégâts sur une zone, puis est réparé, cette zone ne remonte plus qu'à `192` au lieu de `200` tant qu'il n'utilise pas un `Skeleton Repair Bed`

### 5.8. Calcul général des dégâts avec armure et `Toughness`

Le wiki donne les formules suivantes :

#### Dégâts tranchants

`Raw Cut Damage x (1 - Cut resistance) x (1 - Damage resistance) = Cut Damage`

#### Conversion en contondant via l'armure

`Raw Cut Damage x Cut resistance x (1 - Cut resistance efficiency) = Additional Stun Damage`

#### Dégâts contondants

`Raw Blunt Damage x (1 - Blunt resistance) x (1 - Damage resistance) = Blunt Damage`

#### Lecture pratique

- l'armure réduit le tranchant
- une partie du tranchant absorbé devient du `Stun`
- `Toughness` s'applique en plus via `Damage Resistance`
- la valeur flottante affichée en combat additionne `Cut + Stun`

### 5.9. `Hitmult` : pourquoi une même zone se fait souvent focus

Le wiki documente un mécanisme très important appelé `hitmult`.

#### Règle exacte

- chaque fois qu'une zone est frappée, son `hitmult` augmente de `1`
- maximum : `5`
- le `hitmult` redescend de `1` après **27.5 minutes** de jeu
- si le personnage est KO, le `hitmult` de la zone touchée descend à `2` et n'augmente plus jusqu'à ce qu'elle repasse au-dessus de `0`

#### Effet

Le `hitmult` augmente les chances que cette même zone soit retouchée. Le wiki donne l'exemple d'un `Hive Soldier Drone` frappé au `Chest` :

- chance initiale `Chest` : `25%`
- après un coup : environ `40%`
- puis `50%`, etc.

Conséquence pratique :

- une zone déjà fragilisée tend à l'être encore davantage
- un combat peut très vite se transformer en spirale létale sur le torse, la tête ou une jambe

### 5.10. KO, coma et survie immédiate

#### Le `KO point`

Le seuil d'effondrement d'un personnage dépend de `Toughness` :

`KO point = -10 - (0.75 x Toughness)`

Exemples :

- à `0 Toughness` : `-10`
- à `100 Toughness` : `-85`

#### Recovery coma

Le wiki précise :

- si la santé d'une zone vitale descend sous le `KO point`, le personnage entre en `recovery coma`
- dans cet état, il ne peut plus simplement "se relever par volonté"
- il a besoin de soins et de récupération

#### Playing dead

Quand toute l'escouade tombe, les survivants jouent souvent automatiquement le mort jusqu'à ce que le danger s'éloigne. Le wiki rappelle aussi :

- leur donner un ordre peut les forcer à se relever
- cela fait aussi progresser `Toughness`

### 5.11. Effets des blessures par membre

#### Bras

Les bras blessés réduisent fortement la capacité de combat. Le wiki documente notamment :

- un bras sous `0` ou perdu inflige **-34% Strength/Dexterity**
- les armes nécessitant les deux bras deviennent problématiques ou inutilisables si le membre requis n'est pas fonctionnel
- certaines techniques de `Martial Arts` deviennent impossibles si les membres nécessaires sont inutilisables

#### Jambes

Une jambe gravement touchée entraîne :

- boiterie
- chute de vitesse
- incapacité locomotrice si l'état s'aggrave

Même sans formule détaillée ici, c'est l'une des formes de blessure les plus dangereuses en survie, parce qu'elle détruit la seule vraie défense universelle du début de partie : **la fuite**.

#### `Head`, `Chest`, `Stomach`

Ce sont les zones les plus critiques pour la survie. Le wiki documente surtout :

- leur forte fréquence d'impact selon les races
- leurs lourdes pénalités de statistiques via les blessures
- leur rôle central dans la mise en coma

En l'absence de seuil universel unique explicitement donné par les pages consultées pour "mort instantanée", il faut retenir prudemment que la mort survient surtout via :

- effondrement prolongé d'une zone critique
- saignement non traité
- accumulation de dégâts après mise à terre

### 5.12. Premiers soins et état bandé

Les `First Aid Kits` servent à soigner les parties organiques.

#### Types documentés

| Kit | Charges | Poids | Qualité | Prix moyen |
|---|---:|---:|---:|---:|
| `Basic First Aid Kit` | 150 | 1 kg | 5 | c.76 |
| `Standard First Aid Kit` | 400 | 2 kg | 40 | c.147 |
| `Advanced First Aid Kit` | 1000 | 2 kg | 100 | c.265 |

#### Règles importantes

- les kits de soin organique ne soignent pas les `Skeletons`
- ils traitent les blessures organiques et stoppent le saignement
- les gros dégâts demandent ensuite du repos pour vraiment remonter

### 5.13. `Splint Kits`

Les `Splint Kits` ne remplacent pas les bandages, ils les complètent.

#### Règles exactes

- on ne peut atteler (`splint`) qu'un membre organique tombé sous `50 health`
- il faut déjà avoir de la **bandaged health**
- un membre à `0` uniquement à cause de `100 stun damage` ne peut pas être splinté

#### Limite documentée

Le wiki précise :

- on peut splinter jusqu'au niveau de `Field Medic`
- plafond = `qualité du kit + 1`
- `Splint Kit` standard : cap à `26`
- `Advanced Splint Kit` : cap à `51`

#### Utilité pratique

Le `Splint` est vital pour :

- remettre une jambe "cassée" à un niveau fonctionnel minimal
- éviter qu'une retraite tourne à l'exécution
- restaurer temporairement l'usage partiel d'un bras ou d'une jambe

### 5.14. Soins robotiques

Les `Skeletons` et les parties robotiques utilisent des `Skeleton Repair Kits`.

#### Kits documentés

| Kit | Charges | Qualité | Prix moyen |
|---|---:|---:|---:|
| `Authentic Skeleton Repair Kit` | 100 | 20 | c.1,865 |
| `Skeleton Repair Kit` | 500 | 50 | c.4,341 |

#### Points clés

- ils réparent les parties robotiques
- ils sont aussi requis pour les personnages `Skeleton`
- la qualité du kit doit être soutenue par le niveau de `Robotics`
- les blessures à la tête réduisent `Field Medic` et `Robotics`

Pénalité documentée :

- **-0.45% de compétence** par **1% des PV max** perdus à la tête

Exemple du wiki :

- un `Greenlander` avec `80` dégâts à la tête subit **-36%** `Field Medic/Robotics`

### 5.15. Repos : `Bed`, `Camp Bed`, `Skeleton Repair Bed`

#### `Bed`

Le `Bed` standard donne :

- **800% heal rate**
- soit **8x** la guérison organique normale

Le wiki précise aussi :

- la faim est réduite à **1/3** pendant le sommeil
- on peut louer des lits en ville, souvent à partir de `c.50` pour `24 heures`
- coucher un blessé dans un lit stoppe la dégénérescence des blessures

#### `Camp Bed`

Le `Camp Bed` donne :

- **400% heal rate**
- soit **4x** la guérison organique normale
- le sang / huile récupère **2x** plus vite que la normale

Il peut être posé à l'extérieur sans créer d'outpost joueur.

#### `Skeleton Repair Bed`

Le `Skeleton Repair Bed` :

- répare le `Wear and Tear`
- soigne les parties robotiques à **8x**
- fait remonter sang / huile à **2x**
- peut aussi "patcher" des parties organiques, mais sans accélérer leur vraie régénération comme un lit organique

Le wiki note aussi un danger spécifique :

- certains lits de réparation accessibles en milieu hostile exposent les non-`Skeletons` à des risques extrêmes s'ils sont repérés

### 5.16. Faim et nutrition

#### Fonctionnement général

Le wiki donne les règles suivantes :

- chaque point de nutrition consommé remplit la barre de faim de `1`
- les personnages mangent automatiquement quand leur faim passe sous `250`
- si les seules denrées disponibles sont des ingrédients comestibles, ils n'attendent parfois qu'en dessous de `200`
- la nourriture dans un sac à dos peut être partagée avec l'escouade

#### Conséquences pratiques

- la faim dépend de la race
- elle dépend aussi de l'activité : travailler ou courir consomme plus qu'attendre
- l'eau n'est **pas** nécessaire à la survie dans `Kenshi`
- la nourriture ne se périme pas

#### Valeurs nutritionnelles utiles

| Nourriture | Nutrition |
|---|---:|
| `Dried Meat` | 15 |
| `Raw Meat` | 15 |
| `Bread` | 30 |
| `Rice Bowl` | 25 |
| `Cooked Vegetables` | 25 |
| `Chewsticks` | 20 |
| `Gohan` | 75 |
| `Meatwrap` | 50 |
| `Dustwich` | 70 |
| `Foodcube` | 75 |
| `Ration Pack` | 125 |
| `Ancient Nutri-Rations` | 125 |

#### Aliments raciaux particuliers

Le wiki documente aussi des cas spéciaux :

- `Scorchlander` peut manger `Raw Meat`
- les `Hivers` peuvent manger `Raw Meat`
- `Foul Raw Meat` est consommable par les animaux, `Hive Worker Drone` et `Hive Soldier Drone`

### 5.17. Météo et environnement

#### Règle générale

Le wiki précise :

- les `Skeletons` et les animaux ne sont jamais affectés par la météo
- entrer dans un bâtiment rend immunisé à tous les effets météo
- le dernier étage d'un bâtiment protège aussi de `Gas` et `Burning`

#### `Acid Rain`

Effet :

- dégâts `Stun` lents sur les parties organiques non protégées

Particularités :

- `Hivers`, `Skeletons` et animaux n'ont pas besoin de protection contre l'acide
- dans `Deadlands`, `Iron Valleys` ou `Black Desert`, il faut aussi des chaussures pour les races sensibles à cause du sol acide
- **80%** de protection suffisent pour régénérer plus vite que l'acide n'endommage

#### `Burning`

Effet :

- dégâts `Cut` massifs sur toutes les parties organiques exposées

Zone majeure :

- `Venge`

Conséquence pratique :

- le rayon demande des bandages presque immédiats

#### `Dust Storms`

Effet maximum sans protection :

- jusqu'à `-10` `Melee Attack`
- jusqu'à `-10` `Martial Arts`
- jusqu'à `-33.5%` `Perception`
- jusqu'à `-33.5%` `Precision Shooting`

Point stratégique :

- la tempête de poussière réduit aussi la vision et favorise la furtivité

#### `Gas`

Effet :

- dégâts `Stun` au `Chest`
- très rarement au `Stomach`

Le wiki précise aussi :

- dans le `Black Desert`, un `Greenlander` non protégé passe de `100` à `0` en environ **13 minutes** de jeu
- dans les nuages de `Ashlands`, cela prend environ **19 minutes**

### 5.18. Perte de membre et prothèses

#### Règle documentée

Le wiki de `Medical Items` précise :

- lorsqu'un membre tombe à **-100%** de son total et qu'un personnage est frappé en combat, il peut être perdu si l'option est sur `Rare`
- si l'option est sur `Frequent`, le simple passage à `-100%` suffit

Cela s'applique aussi aux `Skeletons`.

#### Conséquence immédiate

- perte d'un membre
- saignement massif
- nécessité d'un remplacement robotique si l'on veut retrouver la pleine fonctionnalité

Le wiki précise aussi qu'on peut équiper rapidement un `Robot Limb` pour stopper une grande partie du saignement.

### 5.19. Capture, esclavage et prédation

#### Capture humaine

Les sources consultées confirment de façon fiable que :

- les `Slave Traders`, `Slave Hunters` et `Manhunters` peuvent asservir des personnages inconscients qu'ils rencontrent

Cela signifie qu'après une défaite, le danger ne s'arrête pas forcément à la fin du combat.

#### Prédation animale

Les recherches consultées indiquent aussi que certains prédateurs exploitent directement les personnages à terre :

- `Beak Things` peuvent manger des personnages inconscients
- `Blood Spiders` et `Skin Spiders` peuvent "drainer" leurs victimes

Conséquence pratique :

- tomber face à des bandits n'est pas le même risque que tomber face à un prédateur
- la capacité à se relever ou à être secouru change complètement l'issue

### 5.20. Lecture stratégique de la survie

#### Ce qui tue le plus souvent en début de partie

- saignement non bandé
- jambe inutilisable puis incapacité à fuir
- capture par esclavagistes
- météo ignorée
- faim prolongée, qui détruit surtout `Strength`
- mise à terre en zone à prédateurs

#### Ce qui sauve le plus souvent

- avoir au moins un second personnage vivant
- porter un `First Aid Kit`
- utiliser un `Camp Bed` après une fuite
- ne pas combattre chargé inutilement
- connaître les races immunisées ou vulnérables à l'acide / météo
- comprendre qu'un personnage peut survivre au combat mais mourir juste après faute de traitement

### Résumé opérationnel de la Partie 5

| Point clé | À retenir |
|---|---|
| `Cut Damage` | saigne et peut empirer avec le temps |
| `Stun Damage` | ne saigne pas et guérit seul |
| `Wear and Tear` | réduit les PV max robotiques, se répare au `Skeleton Repair Bed` |
| `Bed` | `8x` guérison organique, faim réduite à `1/3` |
| `Camp Bed` | `4x` guérison organique |
| `Skeleton Repair Bed` | `8x` sur parties robotiques + répare l'usure |
| `Splint` | nécessite une santé bandée et remonte temporairement un membre critique |
| Nourriture | mangée automatiquement sous `250`, partageable via sac à dos |
| `Acid Rain` | sans danger pour `Hivers`, `Skeletons` et animaux |
| `Dust Storm` | gros malus de précision et d'attaque |
| `Gas` | `Stun` au `Chest`, létal à moyen terme sans masque |
| Perte de membre | à `-100%` selon le réglage `Rare` / `Frequent` |

---

## Partie 6 - Combat

> **Portée de cette partie :** expliquer les règles de combat de `Kenshi` en temps réel avec pause, la différence entre vitesse de combat et vitesse de déplacement en combat, les mécaniques de blocage et d'esquive, les interactions entre `Melee Attack`, `Melee Defence`, `Dodge`, `Martial Arts`, les dégâts `Cut` / `Blunt`, ainsi que le fonctionnement des `Crossbows` et des `Turrets`.

### 6.1. Nature du combat dans `Kenshi`

Le combat de `Kenshi` est un système en temps réel fondé sur :

- l'alternance d'initiatives d'attaque
- des vérifications d'attaque contre défense
- des dégâts localisés par membre
- des vitesses de combat modulées par les statistiques, l'équipement et l'encombrement

Ce n'est ni un système de "tour par tour caché" simple, ni un pur système d'action libre. Chaque échange dépend d'une combinaison de :

- `Melee Attack`
- `Melee Defence` ou `Dodge`
- `Dexterity`
- `Combat Speed`
- type d'arme
- état du corps
- armure
- environnement

### 6.2. Deux vitesses distinctes : `Combat Speed` vs `Combat Move Speed`

Le wiki insiste sur une distinction fondamentale.

| Stat | Rôle |
|---|---|
| `Combat Speed` | multiplie la vitesse d'attaque et de blocage |
| `Combat Move Speed` | vitesse de déplacement du personnage pendant le combat |

#### `Combat Speed`

Le wiki précise que `Combat Speed` multiplie la vitesse finale d'attaque et de blocage. Il est affecté par :

- certaines armures
- certains vêtements
- l'`Encumbrance`
- le respect ou non de la `Strength` requise pour l'arme

Important :

- `Combat Speed` **n'affecte pas** `Dodge`

#### `Combat Move Speed`

Le `Combat Move Speed` dépend uniquement de la race.

| Race | Combat Move Speed |
|---|---:|
| `Hive Prince` / `Hive Worker Drone` | 1.2 |
| `Hive Soldier Drone` | 1.1 |
| `Greenlander` / `Scorchlander` / `Shek` | 1.0 |
| `Skeleton` / `P4 Unit` / `Soldierbot` | 0.9 |

Conséquence pratique :

- un `Hive Prince` ne frappe pas forcément plus vite qu'un humain
- mais il se replace et orbite plus vite en mêlée

### 6.3. Vitesse d'attaque et vitesse de blocage : construction finale

Le wiki donne les briques suivantes :

| Source | Effet |
|---|---|
| `Melee Attack` | `+0.00152` attack speed par niveau |
| `Dexterity` | `+0.00228` attack speed par niveau |
| `Melee Defence` | augmente la vitesse de blocage |
| `Dexterity` | augmente aussi la vitesse de blocage |
| `Combat Speed` | multiplie le résultat final |

Le wiki rappelle aussi :

- base attack speed estimée : `0.765`
- cap de vitesse d'attaque : `1.2`

Exemple donné :

- avec `100 Attack` et `100 Dexterity`, on obtient `1.145` attack speed
- avec des `Wooden Sandals`, on monte à `1.20225`, mais le cap pratique reste `1.2`

### 6.4. `Melee Attack` : fréquence d'initiative et passage du bloc

Le wiki documente plusieurs règles exactes.

#### Odds d'être l'attaquant

- chaque point d'`Attack` au-dessus de l'adversaire donne `+2.5%` aux odds d'être l'attaquant du prochain échange

Exemple fourni :

- `40` points d'écart donnent un ratio de `2:1`
- soit environ `66%` de chances d'être l'attaquant

#### Passage de la défense

- `1` point d'`Attack` au-dessus de la `Defence` ennemie retire `1.5%` de chance de blocage à partir d'une base de `70%`
- `1` point d'`Attack` en dessous ajoute `1.2%` de chance de blocage à l'adversaire

Conséquence pratique :

- `Melee Attack` n'améliore pas seulement la vitesse
- il augmente la fréquence à laquelle on obtient un vrai échange offensif favorable

### 6.5. `Melee Defence` : blocage armé

Un personnage armé bloque, il n'esquive pas, sauf cas de `stumble`.

Le wiki donne la borne suivante :

- blocage maximal : **95%**
- atteint lorsque `Melee Defence` dépasse l'attaque adverse d'au moins `21 niveaux`

Conséquences :

- au-delà de cette marge, on gagne encore en sécurité contre des adversaires plus forts
- mais contre cet ennemi précis, on a déjà atteint le plafond

### 6.6. `Dodge` : esquive non armée

Le wiki précise :

- `Dodge` sert en combat non armé
- `Dodge` sert aussi lorsqu'un personnage subit une attaque pendant un `stumble`

Plafond documenté :

- esquive maximale : **95%**
- atteinte à `21 niveaux` au-dessus de l'attaque adverse

Limites majeures :

- `Dodge` est écrasé par l'`Encumbrance`
- `Dodge` est une très mauvaise idée avec un équipement lourd

### 6.7. `Martial Arts`

#### Rôle en combat

Les `Martial Arts` déterminent :

- la capacité à toucher à mains nues
- les techniques disponibles
- la fréquence des attaques
- les dégâts

Le wiki rappelle :

- c'est la source de dégâts théorique la plus élevée du jeu
- la portée est très courte
- les animations exposent souvent le combattant aux attaques latérales

#### Techniques par paliers documentés

| Technique | Niveau mini |
|---|---:|
| `Kicklow` | 5 |
| `Shotei / Straight Palm Strike` | 15 |
| `Double Strike` | 25 |
| `Jump Kick` | 30 |
| `Double Punch Mid` | 35 |
| `Mega Kick` | 45 |
| `Jump Knee Strike` | 55 |

#### Force requise

Le wiki précise :

- force requise = `80%` du niveau de `Martial Arts`

#### Dégâts

Pour une attaque de puissance `100`, le wiki donne :

`(2.5 + 0.075 x MA) + (2.5 + 0.075 x MA) x (0.1 x Strength) + (2.5 + 0.075 x MA) x (0.08 x Toughness)`

Points critiques :

- `Strength` et `Toughness` augmentent réellement les dégâts
- `Dexterity` n'augmente que la vitesse
- les organiques font seulement `0.6x` dégâts aux unités robotiques à mains nues
- les `Skeletons` infligent leurs dégâts complets aux robots

#### `Recoil`

Le wiki documente un recul auto-infligé en frappant certains matériaux :

- faible contre `cloth` / `leather`
- mixte `stun + cut` contre `chain`
- plus fort contre `metal plates` et `Skeletons`

Pour supprimer ce `recoil` chez un organique :

- atteindre `200` cumulés entre `Martial Arts + Toughness`
- ou utiliser des membres robotiques
- ou bénéficier d'une protection de poing suffisante

### 6.8. `Cut Damage` vs `Blunt Damage`

#### `Cut Damage`

Effets :

- saignement
- risque de dégénérescence des blessures
- forte pression de soin après le combat

#### `Blunt Damage`

Effets :

- pas de saignement
- mise hors combat progressive via `Stun`
- récupération naturelle sans bandages

#### Conversion par l'armure

Le wiki rappelle :

- une partie du `Cut` absorbé est convertie en `Stun` selon la `Cut resistance efficiency`

Conséquence pratique :

- une armure peut réduire les coupures mais laisser passer beaucoup de trauma contondant

### 6.9. Résistances, `Coverage` et couches d'armure

Le wiki donne trois idées absolument centrales.

#### `Coverage`

Le `Coverage` n'est pas une réduction proportionnelle. C'est une **chance que l'armure s'applique** à la zone touchée.

Exemple :

- `80% chest coverage` veut dire que, sur `20%` des coups au torse, cette pièce ne protège pas du tout

#### Ordre des couches

Le wiki donne cet ordre de résolution :

1. `Head`
2. `Armor (Chest)`
3. `Pants`
4. `Shirt`
5. `Boots`

#### `Armour Penetration`

L'`Armour Penetration` modifie directement les résistances de l'armure adverse.

Conséquence pratique :

- contre des cibles blindées, une arme à pénétration positive prend énormément de valeur
- contre une cible peu blindée, l'avantage peut être beaucoup moins visible

### 6.10. Friendly fire et `Precision Shooting`

#### `Crossbows`

Le wiki documente :

- les `Crossbows` peuvent tuer net des ennemis faibles
- et des alliés
- les grosses cibles sont plus faciles à toucher que les humanoïdes
- les araignées sont particulièrement difficiles à atteindre

#### `Precision Shooting`

Le wiki donne la règle exacte suivante :

- `Precision Shooting` augmente l'évitement du tir allié de **1.5% par niveau**

Le wiki précise aussi :

- cette statistique est réduite pendant les `Duststorms`
- elle est réduite en tirant dans l'obscurité

#### `Turrets`

Le wiki donne pour `Turrets` :

- `0` en compétence = `0%` de chance d'éviter le tir allié
- `50` en compétence = `100%` de chance d'éviter le tir allié

### 6.11. `Crossbows`

#### Rôle mécanique

Le wiki attribue au skill `Crossbows` :

- précision
- vitesse de rechargement
- acquisition de cible
- cadence effective

#### Compétences et attributs utilisées

Le wiki croise quatre sources de performance :

| Élément | Rôle |
|---|---|
| `Crossbows` | précision, reload, acquisition |
| `Perception` | précision, portée pratique, tirs sur cibles mobiles |
| `Dexterity` | reload |
| `Precision Shooting` | évitement du tir allié |

#### Formules documentées

##### Reload

Le wiki donne :

- le temps de reload réel dépend de `Crossbows + Dexterity`
- le calcul est plafonné à `200` au total
- au-delà de `100` pour l'une des deux stats, l'excès ne donne plus de gain supplémentaire pour le reload

##### Déviation

Le wiki précise :

- la déviation angulaire est réduite d'un pourcentage égal à `Crossbows + Perception`
- jusqu'à une déviation théoriquement nulle à `200` cumulés

##### Bloodloss

Le wiki indique que tous les `Crossbows` ont en réalité :

- `Bloodloss = 2.0x`

Exemple donné :

- un tir faisant `100` dégâts contre un `Greenlander` lui retire instantanément `40 blood`

#### Tableau synthétique des arcs documentés

| Arme | Dégâts | Reload | Portée |
|---|---|---|---|
| `Junkbow` | 12-30 | 2.0-4.0s | 30-40 m |
| `Tooth Pick` | 11-32 | 1.3-3.0s | 38-50 m |
| `Ranger` | 23-57 | 2.0-4.5s | 61-79 m |
| `Spring Bat` | 35-101 | 3.5-8.0s | 41-54 m |
| `Oldworld Bow MkI` | 23-64 | 2.5-4.5s | 82-109 m |
| `Oldworld Bow MkII` | 40-77 | 2.3-7.9s | 82-118 m |
| `Eagle's Cross` | 56-127 | 4.1-10s | 152-188 m |

#### Munitions

Le wiki liste :

- `Bolts [Toothpicks]`
- `Bolts [Regulars]`
- `Bolts [Heavies]`
- `Bolts [Longs]`

#### Point spécial : cibles diplomatiques

Le wiki note une mécanique volontaire des développeurs :

- les unités avec tag `Diplomat` sont en pratique quasi immunisées au ciblage direct des `Crossbows`

### 6.12. `Turrets`

Le skill `Turrets` affecte :

- précision
- cadence / reload
- acquisition
- évitement du tir allié

Le wiki donne les valeurs suivantes :

| Effet à skill 0 | Effet au cap documenté |
|---|---|
| précision 25% | précision 125% |
| rate of fire 25% | rate of fire 125% |
| évitement du tir allié 0% | 100% à `Turrets 50` |

Le wiki rappelle aussi :

- les tourelles ne demandent pas de munitions
- elles peuvent néanmoins frapper les alliés

### 6.13. Pénalités d'intérieur

Le wiki documente clairement que certaines armes souffrent d'un malus en intérieur, en particulier :

- `Polearms`
- `Heavy Weapons`
- `Crossbows`

Pour les `Polearms`, des valeurs précises sont citées :

| Arme | Malus indoor |
|---|---:|
| `Heavy Polearm` | -4 |
| `Naginata` | -8 |
| `Naginata Katana` | -4 |
| `Polearm` | -8 |
| `Staff` | -6 |

Le wiki précise aussi que ces pénalités réduisent à la fois :

- `Melee Attack`
- `Melee Defence`

Conséquence pratique :

- les armes longues dominent souvent dehors
- elles peuvent devenir très inefficaces en intérieur, couloir ou maison

### 6.14. Équipement qui accélère ou ralentit le combat

Le wiki liste comme bonus directs de `Combat Speed` :

- `Wooden Sandals` : `1.05x`
- `Assassin's Rags` : `1.1x`

Le wiki liste comme pénalités de `Combat Speed` de très nombreuses pièces lourdes, notamment :

- la plupart des `Backpacks` hors modèles de voleur
- les `Samurai Boots`
- `Crab Shoes`
- `Crab Trousers`
- `Crab Armour`
- les mailles (`Chain Shirt`, `Chainmail`, variantes rouillées / noircies)
- `Mercenary Plate`
- `Samurai Legplates`
- `Samurai Armour`
- `Holy Chest Plate`
- `Ancient Samurai Armour`

Conséquence pratique :

- la lourde protection augmente souvent la survie brute
- mais peut ralentir fortement les échanges offensifs et défensifs

### 6.15. Effets du surnombre

Le wiki consulté documente clairement un bonus d'XP en infériorité numérique :

- **+10% XP** par ennemi supplémentaire au-delà du 1v1
- plafond à **1.666...x** en `1 v 8+`

#### À propos des `Attack Slots`

Les pages wiki consultées ne donnent pas de documentation claire et chiffrée fiable sur un nombre exact d'`Attack Slots` vanilla à citer ici sans risque d'inventer.  
En conséquence, ce guide retient prudemment seulement ce qui est bien documenté :

- être encerclé augmente l'XP
- le rythme réel des échanges dépend de l'initiative d'attaque, du blocage, du `stumble`, de la portée et du placement
- de nombreux mods modifient explicitement cette dimension, ce qui confirme que la sensation de surnombre peut fortement varier selon configuration

### 6.16. Lecture tactique du combat

#### Mêlée légère

Profil favorisé :

- `Dexterity`
- `Melee Attack`
- mobilité
- équipement léger

Bon contre :

- cibles peu protégées
- duel mobile
- entraînement rapide des stats offensives

#### Mêlée lourde

Profil favorisé :

- `Strength`
- `Toughness`
- armure lourde
- armes à forte sortie brute

Bon contre :

- combats prolongés
- lignes de front
- cibles blindées selon l'arme

#### `Martial Arts`

Bon quand :

- stats très élevées
- poids maîtrisé
- recul neutralisé

Mauvais quand :

- début de partie
- nombreux ennemis
- armure lourde
- environnement où tomber signifie être mangé ou capturé

#### Distance

Bon quand :

- ligne de tir claire
- bon `Precision Shooting`
- assez d'espace pour ne pas traverser sa propre ligne

Mauvais quand :

- mêlée compacte
- alliés dans la trajectoire
- cible diplomatique
- araignées ou petites hitbox très mobiles

### 6.17. Principes pratiques pour gagner un combat

- ne pas confondre vitesse de course et vitesse de combat
- ne pas utiliser une arme au-dessus de sa `Strength` réelle
- éviter les armes à gros malus indoor dans les bâtiments
- utiliser des vêtements légers si l'objectif est d'attaquer plus vite
- éviter les `Crossbows` dans une mêlée chaotique si `Precision Shooting` est faible
- ne pas surcharger un pratiquant de `Dodge` ou de `Martial Arts`
- se rappeler qu'une meilleure armure réduit les dégâts subis, mais ne remplace pas une bonne initiative ni une bonne portée

### Résumé opérationnel de la Partie 6

| Point clé | À retenir |
|---|---|
| `Combat Speed` | multiplie attaque et blocage, pas `Dodge` |
| `Combat Move Speed` | dépend uniquement de la race |
| `Melee Attack` | gère initiative offensive + passage du bloc |
| `Melee Defence` | blocage armé, plafond pratique 95% |
| `Dodge` | esquive non armée, détruite par l'encombrement |
| `Martial Arts` | très fort à haut niveau, très risqué à monter |
| `Cut` | saigne, tue après le combat si non bandé |
| `Blunt/Stun` | n'a pas besoin de bandage mais KO vite |
| `Crossbows` | très meurtriers, très sensibles au friendly fire et à la hitbox |
| `Precision Shooting` | `+1.5%` d'évitement du tir allié par niveau |
| `Turrets` | précision / cadence de 25% à 125%, 100% anti-friendly-fire à 50 |
| Intérieur | pénalise fortement les armes longues et lourdes |

---

## Partie 7 - Armes, armures et équipement

> **Portée de cette partie :** documenter les slots d'équipement, les règles d'usage des armes, les grandes classes d'armes de mêlée et de distance, les principes des armures, les effets des sacs à dos et les grades d'équipement les plus importants.

### 7.1. Vue d'ensemble des slots d'équipement

Le wiki `Items` récapitule les emplacements principaux d'un personnage :

| Slot | Usage |
|---|---|
| `Head` | `Headgear` |
| `Chest` | `Shirts` |
| `Armour` | `Body Armour` |
| `Legs` | `Legwear` |
| `Feet` | `Footwear` |
| `Belt` | `Lanterns` |
| `Backpack` | `Backpacks` |
| `Limbs` | `Robot Limbs` uniquement |
| `Weapon 1` | arme principale |
| `Weapon 2` | arme secondaire |

#### Note pratique

Les races ne partagent pas toutes les mêmes slots effectifs :

- les `Skeletons` n'ont pas accès aux `Headgear`, `Shirts` et `Footwear`
- les `Hivers` ont des restrictions lourdes sur tête / chemises / chaussures

Ces restrictions ont déjà été détaillées dans la Partie 3, mais elles conditionnent ici directement les choix d'équipement.

### 7.2. Règles générales d'armement

Le wiki `Weapons` rappelle plusieurs règles importantes.

#### `Weapon 1` et `Weapon 2`

- toutes les armes peuvent aller en `Weapon 1`
- `Weapon 2` n'accepte que les armes de taille maximale **1 de hauteur** et **7 de largeur**
- le personnage utilise normalement `Weapon 1`
- il bascule souvent sur `Weapon 2` si :
  - le bras gauche devient inutilisable pour une arme qui en dépend
  - l'arme principale subit un malus d'intérieur

#### Bras et maniement

- si le bras droit est inutilisable, le personnage ne peut pas utiliser ses armes équipées
- certaines armes lourdes et longues demandent effectivement deux bras fonctionnels

#### Bonus actifs

Le wiki précise :

- seuls les bonus / malus de l'arme **actuellement utilisée** s'appliquent

### 7.3. Grandes classes d'armes de mêlée

Les 6 grandes familles de mêlée sont :

- `Katanas`
- `Sabres`
- `Hackers`
- `Heavy Weapons`
- `Polearms`
- `Blunt Weapons`

Chaque classe entraîne :

- `Melee Attack`
- `Melee Defence`
- la compétence d'arme correspondante

### 7.4. `Katanas`

#### Profil général

Le wiki les décrit comme :

- très orientées `Cut`
- légères
- faciles à prendre en main au début
- excellentes sur cibles organiques peu blindées

#### Modificateurs de classe

Le wiki indique pour la classe `Katana` :

- dégâts contre humains : `+10%`
- dégâts contre robots : `-40%`

#### Armes de la classe

| Arme | Cut | Blunt | Blood loss | AP | Attack | Defense | Indoors | Reach |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `Guardless Katana` | 1.0x | 0x | 1.3x | -30% | +6 | -6 | 0 | 21 |
| `Katana` | 1.0x | 0x | 1.2x | -30% | +4 | -4 | 0 | 21 |
| `Ninja Blade` | 0.8x | 0x | 1.1x | -20% | +2 | -4 | 0 | 21 |
| `Nodachi` | 1.2x | 0x | 1.2x | -20% | +4 | -4 | -4 | 25 |
| `Topper` | 1.1x | 0.1x | 1x | -15% | 0 | 0 | -4 | 25 |
| `Wakizashi` | 0.9x | 0x | 1.2x | -30% | +2 | -2 | +4 | 16 |

#### Lecture pratique

- meilleure famille anti-humains peu blindés
- très mauvais rendement contre robots
- la `Wakizashi` est excellente en arme secondaire et en intérieur
- les `Katanas` ont tendance à moins bien tenir la ligne que les `Sabres`

### 7.5. `Sabres`

#### Profil général

Le wiki les décrit comme des armes :

- défensives
- rapides dans leurs animations
- capables de tenir un ennemi sous pression
- à dominante `Cut` avec un peu de `Blunt`

#### Bonus de classe

Le wiki documente des bonus spécifiques selon l'arme et la famille, notamment :

- bonus massifs contre certaines créatures (`Skimmer`, `Bonedog`, `Spider`, `Small Spider`)
- sur certaines armes, malus `robots` et/ou `animals`

#### Armes de la classe

| Arme | Cut | Blunt | Blood loss | AP | Attack | Defense | Indoors | Reach |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `Desert Sabre` | 1.1x | 0.25x | 1x | 0% | 0 | +2 | 0 | 22 |
| `Foreign Sabre` | 1.2x | 0.15x | 1x | 0% | -4 | +8 | 0 | 20 |
| `Holed Sabre` | 1.0x | 0.25x | 0.9x | 0% | -4 | +6 | 0 | 18 |
| `Horse Chopper` | 1.0x | 0.25x | 0.9x | 0% | -4 | +4 | 0 | 18 |
| `Longsword` | 1.0x | 0.15x | 0.9x | -15% | -2 | +2 | 0 | 20 |
| `Ringed Sabre` | 1.2x | 0.25x | 0.9x | 0% | -2 | +4 | 0 | 20 |

#### Lecture pratique

- meilleure famille pour survivre en duel ou petit nombre
- très bonne ligne défensive
- moins explosive que les `Katanas` pures, mais souvent plus sûre
- `Foreign Sabre` est particulièrement forte pour l'entraînement défensif et la tenue de front

### 7.6. `Hackers`

#### Profil général

Le wiki les décrit comme des armes équilibrées entre `Cut` et `Blunt`, avec :

- bonus contre robots
- bonne pénétration d'armure
- léger malus contre animaux

#### Bonus de classe

Le wiki documente selon l'arme :

- `+20%` à `+50%` contre robots
- parfois bonus contre humains
- `-10%` contre animaux

#### Armes de la classe

| Arme | Cut | Blunt | Blood loss | AP | Attack | Defense | Indoors | Reach |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `Combat Cleaver` | 0.75x | 0.7x | 0.75x | +30% | 0 | 0 | 0 | 19 |
| `Flesh Cleaver` | 0.6x | 0.6x | 0.5x | +30% | 0 | -2 | 0 | 16 |
| `Long Cleaver` | 0.8x | 0.8x | 0.75x | +30% | 0 | -2 | -4 | 25 |
| `Moon Cleaver` | 0.7x | 0.8x | 0.5x | +30% | 0 | -2 | 0 | 18 |
| `Paladin's Cross` | 0.8x | 0.8x | 0.75x | +30% | 0 | +2 | -2 | 23 |
| `Short-Cleaver` | 0.7x | 0.7x | 1x | +10% | 0 | 0 | 0 | 17 |

#### Lecture pratique

- excellente famille anti-robot
- très bonne contre armure grâce au `+30% AP` fréquent
- souvent plus polyvalente que les `Katanas` quand le monde devient plus blindé
- `Paladin's Cross` est l'une des meilleures réponses aux unités robotiques lourdes

### 7.7. `Heavy Weapons`

#### Profil général

Le wiki les décrit comme :

- très lourdes
- à gros dégâts
- excellentes pour frapper plusieurs ennemis
- très dépendantes de la `Strength`

#### Bonus de classe

Le wiki liste :

- `+50%` contre `Leviathan`
- `+50%` contre `Gorillo`
- `+50%` contre `Beak Thing`

#### Armes de la classe

| Arme | Cut | Blunt | Blood loss | AP | Attack | Defense | Indoors | Reach |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `Bull Horn Axe` | 0.3x | 1.8x | 1x | 0% | 0 | 0 | -4 | 32 |
| `Exile Plank` | 0.8x | 1.2x | 1x | 0% | 0 | 0 | -6 | 30 |
| `Falling Sun` | 1.2x | 1.0x | 1x | 0% | 0 | 0 | -6 | 25 |
| `Fragment Axe` | 0.3x | 1.8x | 1x | 0% | 0 | 0 | -6 | 32 |
| `Plank` | 0.8x | 1.2x | 1x | 0% | 0 | 0 | -6 | 30 |

#### Lecture pratique

- meilleure famille pour dégâts de masse et portée lourde
- très forte sur cibles volumineuses
- terriblement pénalisée si la `Strength` réelle n'est pas au niveau
- `Falling Sun` est l'une des armes les plus puissantes du jeu en usage général
- `Fragment Axe` offre une violence brute énorme, mais son maniement est très exigeant

### 7.8. `Polearms`

#### Profil général

Le wiki les décrit comme :

- rapides
- très longues
- excellentes contre animaux
- pénalisées en intérieur

#### Bonus de classe

Le wiki documente notamment :

- `Damage vs animals: +25%` ou `+50%` selon l'arme
- certains modèles ont bonus humains et malus robots

#### Armes de la classe

| Arme | Cut | Blunt | Blood loss | AP | Attack | Defense | Indoors | Reach |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `Heavy Polearm` | 0.7x | 0.4x | 1x | +30% | +4 | 0 | -4 | 26 |
| `Naginata` | 0.8x | 0.2x | 1x | 0% | +6 | 0 | -8 | 28 |
| `Naginata Katana` | 0.85x | 0.2x | 1x | -15% | +4 | 0 | -4 | 26 |
| `Polearm` | 0.5x | 0.5x | 1x | +30% | +6 | 0 | -8 | 28 |
| `Staff` | 0.05x | 0.8x | 0.1x | 0% | +8 | 0 | -6 | 23 |

#### Lecture pratique

- excellente famille anti-faune
- très forte pour garder la distance
- très bonne pour frapper avant l'adversaire grâce à la portée
- souvent catastrophique dans les bâtiments étroits

### 7.9. `Blunt Weapons`

#### Profil général

Le wiki les décrit comme :

- peu létales à long terme
- très adaptées pour neutraliser sans faire saigner fortement
- bonnes contre armure relative

#### Armes de la classe

| Arme | Cut | Blunt | Blood loss | AP | Attack | Defense | Indoors | Reach |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `Heavy Jitte` | 0x | 1.3x | 0.1x | +10% | 0 | +8 | -2 | 21 |
| `Iron Club` | 0.1x | 0.85x | 0.3x | 0% | 0 | 0 | +2 | 18 |
| `Iron Stick` | 0.1x | 0.7x | 0.3x | 0% | -2 | -2 | +2 | 18 |
| `Jitte` | 0x | 0.9x | 0.1x | 0% | 0 | +8 | +4 | 18 |
| `Mercenary Club` | 0.2x | 1.0x | 0.3x | +30% | -2 | 0 | 0 | 18 |
| `Spiked Club` | 0.3x | 1.0x | 2x | +30% | -2 | 0 | 0 | 18 |

#### Lecture pratique

- excellente famille pour capturer plus sûrement des primes vivantes
- le manque de saignement signifie aussi que les cibles se relèvent souvent vite si on ne les sécurise pas
- `Jitte` et `Heavy Jitte` sont très bons pour la défense

### 7.10. Armes secondaires et polyvalence

Le wiki permet déjà de distinguer les armes pouvant aller en `Weapon 2`.

Exemples notables de secondaires efficaces :

- `Wakizashi`
- `Short-Cleaver`
- `Jitte`
- `Heavy Jitte`
- `Iron Club`
- `Iron Stick`
- plusieurs `Katanas` et `Sabres` courts

Usages typiques :

- compenser une arme principale à malus indoor
- survivre après perte d'usage du bras gauche sur une arme à deux mains
- disposer d'un outil défensif ou anti-intérieur

### 7.11. Grades d'armes et fabricants

#### Ce qui est fermement confirmé par les sources consultées

- `Meitou` est le **plus haut grade** du jeu
- `Meitou` n'est fabriqué que par `Cross`
- les `Edgewalkers` sont des armes d'élite extrêmement haut de gamme
- les `Skeleton Smiths` sont aussi des armes de très haut niveau
- `Ancient` est un grade plus ancien, plus léger et plus faible que les meilleures fabrications modernes / exceptionnelles

#### Lecture pratique de la hiérarchie

Pour rester strictement fidèle aux sources consultées ici, on peut affirmer sans risque la hiérarchie qualitative pratique suivante :

1. `Meitou`
2. `Edgewalkers`
3. `Skeleton Smiths` / haut de gamme d'artefacts
4. `Catun Scrapmaster` et grades intermédiaires de qualité
5. `Ancient`, `Unknown` et grades bas / récupérés

Cette hiérarchie sera détaillée plus finement dans les annexes si nécessaire, mais le point essentiel est simple :

- `Meitou` = sommet absolu
- `Edgewalkers` = exceptionnel
- `Skeleton Smiths` = très haut niveau

### 7.12. `Meitou` : armes uniques majeures

Le wiki `Meitou` recense les armes `Meitou` par classe. Quelques références majeures :

| Arme | Classe | Porteur / lieu |
|---|---|---|
| `Falling Sun` | `Heavy Weapons` | `Mad Cat-Lon` à `Cat-Lon's Exile` |
| `Fragment Axe` | `Heavy Weapons` | `Esata` à `Admag` |
| `Paladin's Cross` | `Hackers` | `Holy Lord Phoenix` à `Blister Hill` |
| `Foreign Sabre` | `Sabres` | `Bugmaster` au `Throne of the Bugmaster` |
| `Nodachi` | `Katanas` | `Savant` à `Skinhouse HQ` |
| `Naginata` | `Polearms` | `Crab Queen` à `Crab Town` |
| `Heavy Polearm` | `Polearms` | `Screamer the False` à `Tower of Abuse` |
| `Heavy Jitte` | `Blunt` | `General Hat-12` à `Ashland Dome IV` |

#### Lecture pratique

- un `Meitou` n'est pas seulement une belle arme
- il représente souvent un objectif de campagne, un boss et un palier de puissance

### 7.13. Typologie générale des armures

Le wiki `Armour` distingue 4 catégories :

| Catégorie | Logique générale |
|---|---|
| `Clothing` | peu ou pas de vraie couverture, usages civils ou bonus spécialisés |
| `Light Armour` | bonus de combat, mobilité, furtivité, peu de protection brute |
| `Medium Armour` | compromis couverture / pénalités / protection |
| `Heavy Armour` | meilleure mitigation, mais lourdes pénalités |

#### `Clothing`

- pas de vraie couverture d'armure
- utile pour certaines approches discrètes ou `Martial Arts`

#### `Light Armour`

- favorise `Attack`, `Defense`, `Dodge`, vitesse
- idéale pour voleurs, tireurs, escarmoucheurs et arts martiaux

#### `Medium Armour`

- plus de couverture que la légère
- moins de résistance que la lourde
- moins de pénalités sévères

#### `Heavy Armour`

- meilleure protection
- très forte pour les tanks
- pénalités importantes sur les stats
- peut ralentir fortement les utilisateurs d'armes `Cut` à cause de la pression sur `Dexterity`

### 7.14. Statistiques d’armure à comprendre

Les stats principales sont :

- `Cut Resistance`
- `Blunt Resistance`
- `Cut Resistance Efficiency`
- `Harpoon Resistance`
- `Coverage`

Le wiki `Armor Stats` et `Resistances` rappellent notamment :

- une seule pièce ne peut pas dépasser **90%** de `Cut Resistance`
- les `Shirts` ont leurs résistances multipliées par `0.8`
- le `Coverage` est une chance d'application, pas une réduction moyenne directe

### 7.15. Formules et classes d’armure

Le wiki `Armor Stats` donne ces paramètres de classe :

| Classe | Cut class | Blunt class | Athletics | Combat Speed | Stealth |
|---|---:|---:|---|---|---|
| `Cloth` | 0.4 | 0.03 | 1 à 1 | 1 à 1 | 1 à 1 |
| `Light` | 0.8 | 0.21 | 1 à 1 | 1 à 1 | 1 à 1 |
| `Medium` | 0.9 | 0.27 | 0.85 à 1 | 1 à 1 | 0.9 à 0.9 |
| `Heavy` | 1.0 | 0.3 | 0.8 à 0.95 | 0.9 à 1 | 0 à 0.4 |

Matériaux :

| Matériau | Cut | Blunt | Harpoon |
|---|---:|---:|---:|
| `Cloth` | 0.1 | 1 | 0 |
| `Leather` | 0.55 | 1.33... | 0.35 |
| `Chain` | 0.6 | 1 | 0.6 |
| `Plate` | 0.75 | 2 | 0.9 |

#### Lecture pratique

- `Plate` excelle en résistance brute et `Harpoon`
- `Cloth` pèse peu mais protège peu
- `Chain` et `Leather` sont des compromis importants selon le slot

### 7.16. Poids de l’armure

Le wiki `Armor Stats` précise que le poids dépend :

- du `Coverage`
- du slot
- du matériau

Points utiles :

- le `Head slot` pèse `1.5x` un slot standard équivalent
- le `Shirt slot` pèse `0.5x`
- `Chain` pèse `0.9x` du `Plate`
- `Leather` pèse `0.25x`
- `Cloth` pèse `0.1x`

Conséquence pratique :

- la vraie lourdeur d'un set dépend autant de sa couverture que de sa catégorie marketing

### 7.17. Uniformes de faction

Le wiki `Armour` rappelle qu'une pièce peut porter un tag d'uniforme de faction.

Conséquences :

- le personnage peut être considéré `in Disguise`
- il peut être arrêté pour `Uniform Theft`
- certaines factions peuvent vous attaquer en vous prenant pour leurs ennemis
- être allié à la faction concernée peut rendre ce port acceptable

### 7.18. Sacs à dos (`Backpacks`)

Les `Backpacks` donnent :

- plus d'espace
- parfois un empilement amélioré pour les marchandises
- mais presque toujours un coût de combat

#### Tableau des principaux sacs

| Sac | Taille effective | Poids | Réduction d’encombrement | Malus combat | Combat Speed | Stealth | Dodge |
|---|---:|---:|---:|---:|---:|---:|---:|
| `Small Thieves Backpack` | 64 | 1 kg | 60% | 0 | 1.00x | 1.00x | 1.00x |
| `Thieves Backpack` | 140 | 2 kg | 60% | -2 | 1.00x | 1.00x | 1.00x |
| `Small Backpack` | 64 | 1 kg | 50% | -2 | 0.95x | 0.85x | 0.85x |
| `Medium Backpack` | 140 | 4 kg | 50% | -5 | 0.90x | 0.50x | 0.50x |
| `Scavenger's Basket` | 140 | 1 kg | 30% | -5 | 0.90x | 0.50x | 0.50x |
| `Large Backpack` | 240 | 8 kg | 50% | -10 | 0.80x | 0.25x | 0.25x |
| `Trader's Wooden Backpack` | 64 | 4 kg | 50% | -5 | 0.90x | 0.40x | 0.40x |
| `Wooden Backpack` | 64 | 4 kg | 50% | -5 | 0.90x | 0.50x | 0.50x |
| `Bull Backpack` | 400 | 6 kg | 90% | -4 | 0.80x | 1.00x | 1.00x |
| `Garru Backpack` | 400 | 6 kg | 90% | -4 | 0.80x | 1.00x | 1.00x |
| `Shopkeepers goods bag` | 400 | 100 kg | 0% | -10 | 0.50x | 0.00x | 0.00x |
| `Traders Backpack Large` | 140 | 8 kg | 50% | -10 | 0.80x | 0.20x | 0.20x |

#### Lecture pratique

- le meilleur sac de combat humanoïde est le `Small Thieves Backpack`
- `Thieves Backpack` est le meilleur compromis transport / combat
- `Large Backpack` est excellent pour le portage, désastreux en combat
- les sacs bois / trader sont très utiles pour le commerce à cause de l'empilement

### 7.19. `Belt` et lanternes

Le wiki rappelle :

- le slot `Belt` accueille les `Lanterns`

Utilité pratique :

- éclairage nocturne
- réduction de certaines pénalités liées à l'obscurité pour travail et perception visuelle pratique

### 7.20. Principes d’équipement par rôle

| Rôle | Équipement recommandé en logique générale |
|---|---|
| Tank mêlée | `Heavy Armour`, arme défensive ou lourde, pas de gros sac équipé en combat |
| Dueliste défensif | `Sabre`, armure moyenne ou légère solide |
| Anti-robot | `Hackers`, surtout `Paladin's Cross` / `Combat Cleaver` |
| Anti-faune | `Polearms`, `Heavy Weapons`, certains `Sabres` spécialisés |
| Voleur / éclaireur | armure légère, `Thieves Backpack`, arme secondaire courte |
| Tireur | `Crossbow`, armure légère, bonus `Perception` / `Crossbows`, espace de bolts |
| Arts martiaux | vêtements légers, pas de gros sac, pas d'armure lourde |

### 7.21. Lecture stratégique de l’équipement

- une arme n'est pas "bonne" en soi, elle est bonne si la `Strength`, la `Dexterity`, le lieu et la cible la rendent efficace
- une armure très protectrice peut faire perdre plus de DPS qu'elle n'en fait gagner, selon le rôle
- un sac à dos porté pendant le combat ruine vite un personnage moyen
- la meilleure arme secondaire n'est pas forcément la plus puissante, mais celle qui sauve en intérieur ou après blessure de bras
- une arme à gros malus robots ou armure devient un piège de fin de partie si on ne l'anticipe pas

### Résumé opérationnel de la Partie 7

| Point clé | À retenir |
|---|---|
| `Weapon 2` | limité aux armes courtes, très important tactiquement |
| `Katanas` | rapides, très bonnes sur humains, mauvaises sur robots |
| `Sabres` | excellentes armes défensives et stables |
| `Hackers` | anti-robot et bonne pénétration |
| `Heavy Weapons` | dégâts massifs, très exigeantes en `Strength` |
| `Polearms` | portée et anti-faune, très mauvais indoors |
| `Blunt` | neutralise bien, tue moins par saignement |
| `Meitou` | plus haut grade d'arme du jeu |
| `Heavy Armour` | meilleure mitigation, plus lourdes pénalités |
| `Coverage` | chance de protection, pas réduction partielle automatique |
| `Backpacks` | indispensables logistiquement, souvent catastrophiques en combat |
| `Small Thieves Backpack` | meilleur sac de combat standard |

---

## Partie 8 - Médecine et robotique

> **Portée de cette partie :** détailler les mécaniques de soin organique et robotique, le rôle de `Field Medic` et `Robotics`, l’amputation, les prothèses robotiques, leur fabrication et leurs usages stratégiques.

### 8.1. Vue d’ensemble : deux systèmes médicaux séparés

`Kenshi` sépare très clairement :

- la médecine organique
- la réparation robotique

| Type de corps / membre | Outil principal |
|---|---|
| parties organiques | `First Aid Kits` et `Splint Kits` |
| `Skeletons` et parties robotiques | `Skeleton Repair Kits` / `Robotics Repair Kit` |
| usure structurelle (`Wear and Tear`) | `Skeleton Repair Bed` |

Conséquence pratique :

- un bon médecin organique n'est pas automatiquement un bon technicien robotique
- une escouade mixte demande souvent **deux chaînes de soin**

### 8.2. `Field Medic`

Le wiki décrit `Field Medic` comme la compétence qui :

- sauve des vies
- stoppe les blessures saignantes
- permet de bricoler (`jury-rig`) des membres critiques via `Splint`
- réduit la vitesse à laquelle on vide ses kits

#### Ce que détermine `Field Medic`

- vitesse de premiers soins
- efficacité des `First Aid Kits`
- efficacité des `Splint Kits`
- capacité à exploiter correctement les kits avancés

#### Entraînement

Le wiki indique que `Field Medic` monte en :

- soignant des gens
- fabriquant des medkits au `Medical Workbench`

#### Automatisation

Le wiki rappelle un point d'interface très utile :

- appuyer sur le bouton `MEDIC` ordonne au personnage sélectionné de soigner automatiquement l'escouade
- `Shift + clic` assigne ce rôle de façon permanente

### 8.3. Formule de vitesse de soin organique

La Partie 4 avait déjà établi, d'après le wiki `Statistics`, la formule suivante :

`Medic Speed = 3 + 0.42 x Field Medic`

Conséquence pratique :

- à faible niveau, les soins sont lents et gourmands
- à haut niveau, le même kit est bien mieux exploité

### 8.4. `First Aid Kits`

Les `First Aid Kits` servent à soigner les parties organiques.

#### Tableau récapitulatif

| Kit | Charges | Poids | Qualité | Taille | Prix moyen |
|---|---:|---:|---:|---|---:|
| `Basic First Aid Kit` | 150 | 1 kg | 5 | 1x2 | c.76 |
| `Standard First Aid Kit` | 400 | 2 kg | 40 | 2x2 | c.147 |
| `Advanced First Aid Kit` | 1000 | 2 kg | 100 | 2x3 | c.265 |

#### Lecture pratique

- `Basic` est suffisant très tôt, mais se vide vite
- `Standard` est le meilleur compromis courant
- `Advanced` maximise l'efficacité par emplacement et par charge

### 8.5. `Splint Kits`

Les `Splint Kits` servent à donner temporairement de la vie fonctionnelle à un membre organique très abîmé.

#### Règles exactes documentées

- le membre doit être sous `50 health`
- il faut déjà de la `bandaged health`
- un membre à `0` uniquement par `Stun` ne peut pas être splinté

#### Plafonds documentés

| Kit | Charges | Qualité | Cap pratique |
|---|---:|---:|---|
| `Splint Kit` | 100 | 25 | `26` max rigged health |
| `Advanced Splint Kit` | 100 | 50 | `51` max rigged health |

Le wiki précise que la limite réelle est :

- le niveau de `Field Medic`
- plafonné à `qualité du kit + 1`

#### Usage stratégique

Le `Splint` ne "guérit" pas vraiment. Il sert surtout à :

- remettre une jambe à un niveau suffisant pour fuir
- rendre un bras de nouveau partiellement utilisable
- éviter qu'un survivant reste immobilisé après le combat

### 8.6. `Robotics`

`Robotics` est l'équivalent technique de `Field Medic` pour :

- les `Skeletons`
- les prothèses
- la fabrication de composants robotiques

#### Rôle direct

- réparer les parties robotiques avec des kits
- fabriquer pièces et matériaux robotiques

#### Formule de vitesse

Issue de la Partie 4 et du wiki :

`Robotics speed = 3 + 0.42 x Robotics`

#### Modificateurs raciaux utiles

Le wiki `Robotics` rappelle :

- `Skeleton` a un bonus d'XP
- `Shek` et `Hive Soldier Drone` ont un malus d'XP

### 8.7. `Skeleton Repair Kits`

Les `Skeleton Repair Kits` servent à réparer les membres robotiques et les `Skeletons`.

#### Tableau récapitulatif

| Kit | Charges | Qualité | Taille | Prix moyen |
|---|---:|---:|---|---:|
| `Authentic Skeleton Repair Kit` | 100 | 20 | 2x3 | c.1,865 |
| `Skeleton Repair Kit` | 500 | 50 | 2x3 | c.4,341 |

#### Usage

- réparation en combat ou hors combat des parties robotiques
- soin des `Skeletons`
- entretien de personnages organiques amputés équipés de membres artificiels

### 8.8. Pénalités sur les compétences de soin

Le wiki `Medical Items` documente une règle très importante :

- le manque de lumière réduit seulement `Robotics`
- les blessures réduisent `Field Medic` **et** `Robotics`

Formule documentée pour les blessures à la tête :

- **-0.45% de compétence** par **1% des PV max** perdus à la tête

Exemple officiel :

- un `Greenlander` avec `80` dégâts à la tête reçoit **-36%** à `Field Medic/Robotics`

Conséquence pratique :

- le meilleur médecin du groupe peut devenir mauvais au pire moment s'il prend un coup à la tête

### 8.9. Soigner alliés, neutres et ennemis

Le wiki `Field Medic` précise :

- on peut soigner n'importe quel allié ou ennemi à terre
- soigner un ennemi conscient n'est pas toujours possible

Le wiki `Robot Limbs` ajoute un cas spécial :

- installer une prothèse sur un ennemi à terre ouvre ensuite la possibilité de le soigner plus tard s'il est blessé à nouveau

### 8.10. Amputation : règles exactes

Le wiki `Robot Limbs` et `Medical Items` sont très clairs :

- si un membre passe sous **-100%** de sa santé max suite à une attaque, il peut être arraché
- le loading tip du jeu parle d'arme tranchante, mais le wiki précise que **n'importe quelle attaque** peut le faire si la condition est remplie

#### Réglage du jeu

Selon les options :

| Réglage | Effet |
|---|---|
| `Rare` | le membre tombe quand il est sous `-100%` et subit un nouveau coup |
| `Frequent` | le simple passage sous `-100%` suffit |
| `Never` | pas de perte de membre naturelle |

#### Après perte du membre

Le wiki donne une règle exacte de saignement :

- `0.2 bleeding` par point de dégâts `Cut` et de santé bandée négative sur le membre perdu
- `0.002 steady bleeding` par point également

La `steady bleeding` :

- ne s'arrête pas tant que la blessure n'est pas bandée
- peut être stoppée instantanément en équipant un membre robotique

### 8.11. Installation d’une prothèse

Le wiki précise :

- le bouton `Limbs` de l'inventaire devient utilisable quand un personnage a perdu un membre naturel
- on équipe ensuite la prothèse comme un élément d'équipement
- une fois installée, la prothèse **ne compte plus** dans l'`Encumbrance`

#### Limite fondamentale

- tous les personnages, y compris les `Skeletons`, doivent d'abord perdre leur membre naturel avant de pouvoir porter une prothèse
- les animaux ne peuvent ni perdre de membres ni utiliser de prothèses

### 8.12. Réaction de la `Holy Nation`

Le wiki `Robot Limbs` documente une conséquence politique très importante :

- un personnage avec membres robotiques est traité par la `Holy Nation` comme s'il était assimilé aux `Skeletons`
- il sera attaqué à vue sauf si la relation de faction atteint `50+`

Même avec `50+` de relation :

- les personnages équipés de prothèses ne peuvent pas interagir normalement avec `Holy Lord Phoenix`, les `Paladins`, `Holy Priests` et vendeurs `Holy Nation`

### 8.13. Grandes familles de prothèses

Le wiki `Robot Limbs` fournit les stats de **grade `Masterwork`**. C'est la base la plus utile pour comparer les rôles.

#### Bras : lecture générale

| Famille | Logique |
|---|---|
| `Economy Arm` | peu cher, faible PV, gros malus |
| `Skeleton Arm` | polyvalent, robuste |
| `KLR Series Arm` | très robuste, orienté force / tanking |
| `Industrial Lifter Arm` | bras de travail / force |
| `Steady Arm` | tir / précision / crochetage |
| `Thief's Arm` | vol / crossbows / crochetage |

#### Jambes : lecture générale

| Famille | Logique |
|---|---|
| `Economy Leg` | solution d'urgence peu coûteuse |
| `Skeleton Leg` | polyvalente, robuste |
| `KLR Series Leg` | très robuste mais catastrophique en mobilité discrète |
| `Stealth Leg` | discrétion |
| `Scout Leg` | vitesse maximale |

### 8.14. Bras robotiques : valeurs `Masterwork`

#### Bras gauches

| Modèle | PV | Crossbow | Lockpicking | Thievery | Strength | Dexterity | Swimming | Notes |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| `Economy Arm (left)` | 95 | -11.5% | -52.5% | -52.5% | -20.7% | -25% | 0 | budget |
| `Skeleton Arm (left)` | 170 | -10.75% | -10.75% | 0 | +25% | -25% | +3 | polyvalent force |
| `KLR Series Arm (left)` | 245 | -8.75% | -8.75% | 0 | +10% | +10% | -25% | tank |
| `Industrial Lifter Arm (left)` | 195 | -12% | -12% | 0 | +23.75% | -25% | +3 | force / travail |
| `Steady Arm (left)`* | 145 | +25% | +20% | 0 | 0 | -25% | 0 | tir / précision |

#### Bras droits

| Modèle | PV | Crossbow | Lockpicking | Thievery | Strength | Dexterity | Swimming | Notes |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| `Economy Arm (right)` | 95 | -11.5% | -52.5% | -52.5% | -20.7% | -25% | 0 | budget |
| `Skeleton Arm (right)` | 170 | -10.75% | -10.75% | 0 | +25% | -25% | +3 | polyvalent force |
| `KLR Series Arm (right)` | 245 | -8.75% | -8.75% | 0 | +10% | +10% | -25% | tank |
| `Industrial Lifter Arm (right)` | 195 | -12% | -12% | 0 | +23.75% | -25% | +3 | force / travail |
| `Thief's Arm (right)`* | 145 | +25% | +25% | +20% | 0 | -16% | 0 | voleur / tireur |

`*` non craftable par le joueur.

### 8.15. Jambes robotiques : valeurs `Masterwork`

#### Jambes gauches

| Modèle | PV | Stealth | Athletics | Swimming | Notes |
|---|---:|---:|---:|---:|---|
| `Economy Leg (left)` | 95 | -14% | -14% | -50% | budget |
| `Skeleton Leg (left)` | 170 | -42% | +10% | -25% | polyvalente |
| `KLR Series Leg (left)` | 290 | -52% | -50% | 0 | tank extrême |
| `Stealth Leg (left)` | 170 | +25% | +4% | -25% | infiltration |
| `Scout Leg (left)` | 145 | -8% | +38% | -1% | vitesse |

#### Jambes droites

| Modèle | PV | Stealth | Athletics | Swimming | Notes |
|---|---:|---:|---:|---:|---|
| `Economy Leg (right)` | 95 | -14% | -14% | -50% | budget |
| `Skeleton Leg (right)` | 170 | -42% | +10% | -25% | polyvalente |
| `KLR Series Leg (right)` | 290 | -52% | -50% | 0 | tank extrême |
| `Stealth Leg (right)` | 170 | +25% | +4% | -25% | infiltration |
| `Scout Leg (right)` | 145 | -8% | +38% | -1% | vitesse |

### 8.16. Que choisir selon le rôle

| Rôle | Membres recommandés |
|---|---|
| Tank mêlée | `KLR Series Arm`, `KLR Series Leg`, `Skeleton Arm` selon compromis |
| Porteur / `Strength` / `Martial Arts` | `Industrial Lifter Arm` |
| Tireur | `Steady Arm (left)` + `Thief's Arm (right)` ou compromis `Skeleton Arm` |
| Voleur / éclaireur | `Thief's Arm`, `Stealth Leg`, parfois `Scout Leg` |
| Runner pur | double `Scout Leg` |
| Généraliste robuste | `Skeleton Arm` + `Skeleton Leg` |
| Remplacement économique | `Economy` en début de campagne |

### 8.17. Point important : bonus trompeurs

Le wiki `Robot Limbs` donne une information cruciale :

- le `Unarmed Damage Bonus` affiché sur les membres robotiques **ne fonctionne pas réellement** en `v1.0.55`

Conséquence :

- pour augmenter les dégâts de `Martial Arts`, il faut surtout viser les membres qui augmentent la `Strength`
- en pratique, les `Industrial Lifter Arms` sont les meilleurs pour cela

### 8.18. Fabrication robotique

Le wiki `Robot Limbs` et `Robotics Bench` documentent la chaîne suivante.

#### Recherche

Le `Robotics Bench` nécessite la recherche `Robotics`.

Pour la fabrication de pièces, le wiki `Robotics` mentionne aussi :

- `Robotics`
- `Steel Bars`
- `Electrical Crafting`

#### Production au `Robotics Bench`

Le `Robotics Bench` peut produire :

- `Skeleton Repair Kit`
- `Skeleton Muscle`
- `Robotics Components`
- `Press`
- `Motor`
- `Hinge`

Coût de construction du `Robotics Bench` :

| Ressource | Quantité |
|---|---:|
| `Electrical Components` | 1 |
| `Iron Plates` | 4 |

Consommation :

- `Power Consumption: -5`

#### Recettes clés documentées

| Produit | Entrées |
|---|---|
| `Press` | `2 Iron Plates` |
| `Motor` | `1 Iron Plate + 1 Electrical Components` |
| `Skeleton Muscle` | `2 Steel Bars + 1 Press` |
| `Robotics Components` | `1 Motor + 1 Skeleton Muscle` |
| `Robotics Repair Kit` | `1 Steel Bars + 0.5 Robotics Components` |

#### Fabrication des membres

Le wiki `Robot Limbs` précise :

- les membres sont fabriqués au `Skeleton Limb Bench`
- les composants intermédiaires viennent du `Robotics Bench`
- il n'y a pas de `Blueprints` pour les membres
- les recherches de la branche `Crafting Tech` les débloquent

Paliers documentés :

- `Economy limbs` : tech level 4
- `Skeleton limbs` : tech level 5
- autres membres avancés : tech level 6

Les membres non craftables par le joueur :

- `Steady Arm`
- `Thief's Arm`

### 8.19. Qualité de fabrication des membres

Le wiki précise :

- la qualité dépend du niveau de `Robotics`
- il existe aussi une part d'aléatoire
- la qualité souffre si l'artisan est blessé ou travaille dans une mauvaise lumière
- contrairement aux forgerons d'armes / d'armures, un roboticien peut atteindre un niveau où toute sa production sort au maximum

### 8.20. Approvisionnement et lieux d’achat

Le wiki recense les vendeurs suivants :

- `Travel and Repairs Shop`
- `Robotics Workshop`
- `Robotics Shop`
- `Mongrel Robotics Workshop`
- `Hive Robotics Shop`

Tendance documentée :

- les boutiques `Hive` vendent surtout des `Economy limbs`
- les boutiques tenues par des `Skeletons` proposent du matériel de plus haut niveau
- `Black Desert City` offre une sélection particulièrement riche en membres de qualité

### 8.21. Stratégie médicale d’escouade

#### Escouade organique

À prévoir :

- au moins un vrai spécialiste `Field Medic`
- `First Aid Kit` sur chaque combattant ou au moins sur les survivants de secours
- `Splint Kit` pour les retraites longues

#### Escouade mixte

À prévoir :

- `Field Medic`
- `Robotics`
- kits organiques + kits robotiques
- accès régulier à un `Skeleton Repair Bed`

#### Escouade robotique

À prévoir :

- stock important de `Skeleton Repair Kits`
- contrôle de l’usure (`Wear`)
- points de réparation connus sur la carte

### 8.22. Synthèse stratégique

- la médecine de `Kenshi` n'est pas un "consommable annexe", c'est une ressource de survie centrale
- une escouade sans vraie compétence médicale gaspille ses kits et laisse mourir des membres
- la robotique n'est pas juste du confort de fin de partie : elle devient structurante dès les premières amputations
- certaines prothèses changent totalement un rôle, surtout `Scout Leg`, `Stealth Leg`, `Industrial Lifter Arm`, `Thief's Arm` et `Steady Arm`
- la politique compte : les prothèses rendent immédiatement la `Holy Nation` problématique

### Résumé opérationnel de la Partie 8

| Point clé | À retenir |
|---|---|
| `Field Medic` | vitesse + efficacité des soins organiques |
| `Robotics` | équivalent pour `Skeletons` et membres robotiques |
| `Medic Speed` | `3 + 0.42 x Field Medic` |
| `Robotics Speed` | `3 + 0.42 x Robotics` |
| Amputation | membre sous `-100%`, selon réglage `Rare/Frequent` |
| Pose de prothèse | stoppe immédiatement le `steady bleeding` du membre perdu |
| `Skeleton Repair Bed` | indispensable pour corriger le `Wear and Tear` |
| `Industrial Lifter Arm` | meilleur bras orienté `Strength` |
| `Scout Leg` | meilleure jambe orientée vitesse |
| `Stealth Leg` | meilleure jambe orientée infiltration |
| `Thief's Arm` / `Steady Arm` | meilleurs bras spécialisés vol / tir |
| `Holy Nation` | hostile aux personnages portant des membres robotiques |

## Partie 9 - Furtivité, crime et contrôle social

La couche "crime" de `Kenshi` ne se résume pas à un simple drapeau binaire "vu / pas vu". Elle combine :

- la discrétion réelle du personnage (`Stealth`)
- la difficulté d'une action précise (`Thievery`, `Lockpicking`, `Assassination`)
- le contexte social : propriété, zone privée, faction locale, présence policière, statut d'esclave, prime active
- les outils de camouflage : obscurité, uniforme, timing, mobilité

Une très bonne infiltration consiste donc rarement à n'optimiser qu'une seule statistique.

### 9.1. `Stealth`

`Stealth` détermine la capacité à rester non détecté en mode furtif, à circuler discrètement, à éviter l'identification quand on porte un déguisement (`Disguise`) et à limiter la reconnaissance lorsqu'une prime (`Bounty`) est active.

#### Ce qui influence concrètement la furtivité

Le wiki confirme que `Stealth` est affecté par :

- les blessures : elles rendent le personnage plus lent et plus bruyant
- le poids porté : charges lourdes et armures pénalisent la furtivité
- la lumière
- la distance à l'observateur
- le couvert (`Cover`)

Le calcul interne exact de détection n'est pas documenté publiquement sur le wiki sous forme de formule complète. En revanche, les facteurs ci-dessus sont explicitement confirmés.

#### Indicateurs visuels du mode furtif

Quand le personnage active `Stealth`, deux icônes apparaissent :

- **Œil bleu** : aucun PNJ ne vous voit actuellement
- **Œil jaune** : vous êtes dans la ligne de vue d'un PNJ, mais pas encore repéré ; une flèche jaune indique la direction de la menace
- **Œil rouge** : vous êtes vu
- **Soleil** : niveau de lumière qui frappe votre personnage

Règle pratique très importante :

- dans l'obscurité, on est beaucoup plus difficile à détecter
- être éclairé face à un observateur dans le noir est au contraire très mauvais

#### Équipement favorable à `Stealth`

Le wiki liste notamment les bonus suivants :

| Équipement | Effet |
|---|---|
| Nu (`Naked`) | `+20% Stealth` |
| `Ninja Rags` | `+30% Stealth` |
| `Swamp Ninja Mask` | `+10% Stealth` |
| `Ninja Pants` | `+10% Stealth` |
| `Ninja Gi` | `+10% Stealth` |
| `Dustcoat` | `+10% Stealth` |
| `Dark Leather Shirt` | `+10% Stealth` |
| `Black Rag Shirt` | `+10% Stealth` |
| `Basket Hat` | `+10% Stealth` |
| `Assassin's Rags` | `+10% Stealth` |
| `Stealth Leg` | bonus via membre robotique spécialisé |

#### Progression de `Stealth`

- on gagne de l'XP en utilisant le mode furtif à proximité d'ennemis
- se faufiler près de cibles hostiles rapporte davantage que dans une zone neutre
- à partir d'un niveau total supérieur à `30`, le personnage obtient l'animation de course furtive "ninja run" et un gain de vitesse en déplacement furtif

#### Conséquences stratégiques

- `Stealth` est la base commune du vol, de l'évasion, du déguisement et du KO silencieux
- une charge trop lourde détruit rapidement une tentative d'infiltration
- un infiltrateur n'est pas seulement un "voleur" : c'est aussi souvent le meilleur évadé de prison

### 9.2. `Assassination`

`Assassination` permet de s'approcher d'une cible en `Stealth` et de tenter un KO silencieux par derrière.

#### Fonction exacte

Cette statistique affecte :

- la chance de réussir un KO furtif
- la durée d'inconscience provoquée
- la chance de kidnapper quelqu'un avec succès
- la résistance contre les tentatives de KO / d'enlèvement
- la chance de se libérer quand on est transporté

#### Limites

- impossible de faire un `stealth knock-out` sur les animaux
- il faut être en mode `Stealth`

#### Résistance de la cible

Le wiki indique que les chances de réussite sont réduites par la statistique la plus pénalisante parmi :

- `Toughness`
- `Assassination`
- `Thievery`
- `Defence`

`Toughness` compte **deux fois plus** que les autres facteurs. Exemple donné par le wiki : une cible avec `30 Toughness` peut être plus difficile à assommer qu'une unité avec `59 Defence`.

#### Expérience

- les tentatives ratées donnent `3x` plus d'XP que les réussites
- on progresse aussi bien sur succès que sur échec

#### Multiplicateurs d'équipement

| Armure | Multiplicateur `Assassination` |
|---|---|
| `Assassin's Rags` | `1.30` |
| `Ninja Rags` | `1.10` |
| `Plate Jacket` | `0.80` |
| `Mercenary Plate` | `0.70` |
| `Ancient Samurai Armour` | `0.50` |
| `Empire Samurai Armour` | `0.50` |
| `Samurai Armour` | `0.50` |
| `Unholy Chest Plate` | `0.50` |
| `Crab Armour` | `0.20` |

#### Usage stratégique

- `Assassination` est beaucoup plus fort quand il sert à **ouvrir un passage**, pas à nettoyer une ville entière
- la vraie sécurité d'une infiltration vient du duo `Stealth` + `Assassination`, pas de l'un sans l'autre
- contre des cibles endurantes, `Toughness` rend les KO bien moins fiables qu'on pourrait le croire

### 9.3. Vol (`Thievery`)

`Thievery` détermine la capacité à voler dans des conteneurs, sur des personnages et à écouler des biens volés.

#### Règles de base

- voler un objet au sol nécessite généralement `Alt` si l'objet est dans le monde
- prendre un objet rouge (`red item`) compte comme un vol
- piller un corps n'exige pas `Alt`, mais cela peut rester un crime selon le contexte
- voler dans un conteneur dépend de `Thievery` et de la proximité des PNJ

Même après un vol réussi sans avoir été vu, il existe encore une petite fenêtre de détection : un timer apparaît au-dessus du nom du personnage, indiquant qu'il faut attendre quelques secondes avant d'être totalement hors soupçon.

#### Revente d'objets volés

Le wiki donne une règle claire :

- vendre à une **autre faction**, à la `Hive` ou aux `Shinobi Thieves` : `100%` de réussite
- revendre à la faction à qui vous avez volé : chance de réussite = `20% + (0.42 x Thievery)%`

La plupart des objets volés, y compris beaucoup de `Trade Goods`, se vendent à **la moitié** de leur valeur normale.

#### Gain d'expérience

Le wiki précise :

- aucun XP si la chance de réussite est de `98%` ou plus

Valeurs de référence au niveau `0` :

| Action | XP de niveau 0 |
|---|---|
| voler un objet posé au sol | `30%` |
| se faire attraper en vendant un objet volé | `60%` |
| voler dans un conteneur sans être pris | `60%` |
| échouer à voler sur un personnage endormi / faisant le mort | `240%` |
| être pris en train de voler dans un conteneur sans être attaqué | `240%` |

#### Multiplicateurs raciaux de progression

- bonus : `Hive Prince`, `Hive Worker Drone`, variantes `Deadhive`/`Southern Hive` équivalentes
- malus : `Shek`, `Skeleton` et la plupart des variantes squelettes associées

#### Outils utiles

- `Thief's Arm` améliore le niveau effectif de vol si la qualité est suffisamment bonne
- les pièces donnant du `Stealth` restent très utiles, car réussir le vol ne suffit pas : il faut encore ne pas être identifié

### 9.4. `Lockpicking`

`Lockpicking` couvre l'ouverture des portes, cages, coffres et menottes / entraves.

#### Règle de tentative

Une serrure ne peut être tentée que si la chance d'ouverture atteint au moins `5%`.

Le wiki fournit la formule de succès :

`Chance = 90 / (2^(Complexité de serrure - Lockpicking/10))`

Avec :

- un plafond à `90%`
- impossibilité de tenter en dessous de `5%`

Conséquence importante :

- il faut environ un niveau de `Lockpicking` situé à `41.69` points sous la complexité de la serrure pour simplement atteindre le seuil minimal de tentative
- donc, pour une serrure de niveau `100`, il faut environ `58.31` en `Lockpicking` pour pouvoir commencer à tenter

#### Effets de l'emprisonnement

Quand un personnage est emprisonné, il subit un malus de `-10 Lockpicking`.

Le wiki précise toutefois que ce malus n'empêche pas de tenter une serrure que l'on pourrait normalement ouvrir : le seuil d'éligibilité reste basé sur la capacité normale du personnage.

#### Rendement XP

- une ouverture réussie rapporte `5x` plus d'XP qu'un échec
- en pratique, il est donc souvent plus rentable d'ouvrir régulièrement des serrures un peu plus faciles que d'échouer en boucle sur des serrures trop dures

#### Cages de prisonnier construites par le joueur

- toutes les `Prisoner Cages` construites par le joueur sont à difficulté `15`

#### Multiplicateurs raciaux

- aucun malus racial documenté
- seul `Hive Prince` reçoit un bonus d'XP

### 9.5. Système de crime

Le crime dans `Kenshi` dépend de trois choses :

- l'action commise
- le fait d'être vu ou identifié
- la juridiction de la faction locale

Le wiki confirme qu'on peut se faire rechercher pour :

- entrer en `Trespassing` dans des bâtiments privés
- voler (`Theft`)
- looter un inconscient (`Looting`)
- crocheter (`Burglary`)
- agresser (`Assault`)
- s'évader (`Escaping Prison`)
- kidnapper (`Kidnapping`)
- commettre certains actes assimilés à du `Terrorism`

#### Tableau des crimes documentés

| Crime | Expiration | Peine | Prime ajoutée |
|---|---:|---:|---:|
| `Trespassing` | `4 h` | `2 h` | `c.100` |
| `Looting` | `20 h` | `10 h` | `c.500` |
| `Assault` | `20 h` | `10 h` | `c.500` |
| `Burglary` | `40 h` | `20 h` | `c.1,000` |
| `Theft` | `100 h` | `50 h` | `c.2,500` |
| `Escaping Prison` | `100 h` | `50 h` | `c.2,500` |
| `Terrorism` | `200 h` | `100 h` | `c.5,000` |
| `Kidnapping` | `200 h` | `100 h` | `c.5,000` |

Règle générale du wiki :

- le temps d'expiration d'une prime est de `4 heures` pour chaque `c.100` ajoutés
- si le personnage est emprisonné, la peine à purger vaut la **moitié** de ce temps

#### `Trespassing`

- certaines maisons sont privées ; il faut vérifier l'état `Public`
- pendant la journée, plusieurs PNJ vous demanderont parfois d'abord de sortir avant que le crime soit réellement enregistré
- certaines zones militaires déclenchent plus vite la faute

#### Cas piégeux

- se défendre contre une faction locale après une intrusion peut tout de même produire une prime pour `Assault`
- même en `Block` / `Passive`, un personnage pris dans une mauvaise juridiction peut accumuler des crimes si la situation dégénère

### 9.6. Primes (`Bounties`)

Une prime est une dette judiciaire émise par une faction pour un personnage recherché.

#### Qui tente l'arrestation

Le wiki cite explicitement :

- `United Cities`
- `Shek Kingdom`
- `The Holy Nation`
- `Mongrel`
- `Bounty Hunters`

Si le personnage recherché est vaincu, ces factions peuvent l'enfermer en cage. Dans les juridictions pro-esclavagistes, il peut être converti en esclave avant la fin de sa peine.

#### Reconnaissance et notoriété

- plus la prime est élevée, plus le personnage est facilement reconnu
- police et chasseurs de primes reconnaissent mieux que les civils

Seuil critique :

- au-dessus de `c.10,000`, le personnage devient `notorious`
- une prime notoire n'expire plus naturellement
- si elle est de `c.25,000` ou moins, elle peut encore disparaître via l'emprisonnement
- au-dessus de `c.25,000`, il faut en général payer une caution par dialogue avec l'autorité compétente

Coût de libération :

- `2x` la valeur de la prime

#### Encaissement des primes ennemies

Pour toucher une prime :

- il faut livrer le corps à la police / autorité concernée
- **vivant** : `100%` de la récompense
- **mort** : `50%`

Effet diplomatique standard :

- généralement `+2` relation avec la faction bénéficiaire
- pour la `Holy Nation`, cela peut monter à `+5` si l'on renonce au paiement

### 9.7. Fouille, confiscation et reconnaissance par les gardes

Le système policier ne se contente pas de vérifier l'acte ; il réagit aussi au statut du personnage.

#### Cas où les gardes deviennent particulièrement dangereux

- prime active
- statut `escaped slave` / `ex-slave`
- possession de contrebande dans une ville qui l'interdit
- uniforme de faction porté sans couverture crédible

Le wiki ne donne pas de formule universelle de "fouille". En revanche, il confirme :

- qu'un personnage avec prime doit éviter les villes à présence policière
- qu'il faut du temps pour être reconnu, pas une détection instantanée
- que rester visible trop longtemps augmente fortement le risque

Conclusion pratique :

- entrer vite, faire l'action, sortir vite
- éviter les arrêts au milieu des gardes
- réserver les gros sacs et les cargaisons illégales aux mules protégées ou aux routes sans police

### 9.8. Déguisement (`Disguise`) et infiltration par uniforme

Le `Disguise` permet d'utiliser les uniformes de faction pour être traité comme membre ou allié de cette faction, tant que la tromperie tient.

#### Principes fondamentaux

- une pièce marquée comme uniforme de faction active la logique de déguisement
- l'efficacité du déguisement est visible dans l'inventaire
- `Stealth` aide à éviter que le déguisement soit percé

#### Règles wiki importantes

- casque + jambes + torse fournissent en général `100%` ou presque du déguisement
- si vous allez directement vers les membres de la faction dont vous portez l'uniforme, il existe une pénalité d'environ `40%`
- si vous êtes un esclave évadé essayant d'utiliser l'uniforme de la faction qui vous a réduit en esclavage, il existe une pénalité d'environ `50%`
- lorsqu'un déguisement est percé pour `uniform theft`, il reste "blown" environ `250 s`
- après cela, une pénalité persiste encore car les gens "reconnaissent votre visage"

#### Effets en jeu

- la faction peut vous considérer comme allié tant que le déguisement tient
- ses membres peuvent vous soigner ou vous défendre
- si le déguisement tombe, alarme et hostilité immédiates
- dans les `United Cities`, être découvert en uniforme volé peut donner une prime pour `uniform theft`

#### Attention diplomatique

Porter le mauvais uniforme dans le mauvais territoire peut être catastrophique :

- un uniforme de `Holy Nation` en territoire `Shek` peut attirer l'hostilité, même si votre personnage n'est pas loyaliste HN

### 9.9. Prison

La prison dans `Kenshi` n'est pas seulement une pause punitive. C'est une boucle de gameplay avec :

- cage
- malus de `Lockpicking`
- surveillance
- potentielle escalade vers l'esclavage

#### `Prisoner Cage`

- une cage retient un seul personnage
- un personnage joueur peut y entrer volontairement avec `get in`
- un PNJ transporté peut y être placé avec `put in`

#### Effets annexes

- parler à un prisonnier enfermé fait baisser la relation avec sa faction de `-1`

#### Évasion

Deux méthodes principales :

1. choisir `escape`, ce qui lance directement le `Lockpicking`
2. déverrouiller d'abord la cage, puis sortir au bon moment

La deuxième méthode est souvent meilleure pour les évasions furtives, car elle laisse choisir la fenêtre de sortie.

#### Particularité importante des cages non-joueur

Le wiki indique que les cages non possédées par le joueur peuvent entraîner un **enslavement instantané** pour les personnages déjà marqués `ex-slave` ou `escaped slave`.

### 9.10. Esclavage

L'esclavage est une mécanique centrale de contrôle social, surtout chez :

- `United Cities`
- `Slave Traders`
- `The Holy Nation`
- `Reavers`
- `Manhunters` / `Slave Hunters`

#### Quand un personnage est réduit en esclavage

Le wiki confirme :

- confiscation des armes
- remplacement d'une partie de l'équipement par `Prisoner Shackles`
- pour certaines morphologies incapables de porter des chaussures : `Hive Prisoner Shackles`
- le reste de l'équipement peut être retiré plus tard, selon la faction et le lieu

#### Comportement d'un esclave joueur

Quand le personnage est asservi :

- sa liste de `Jobs` est remplacée par `Obedient Slave`
- il suit les ordres de ses maîtres : travail, déplacement, parfois soutien défensif

Retirer ce job entraîne le statut d'`escaped slave`, parfois avec un léger délai.

#### Évasion d'esclave

Le wiki insiste sur plusieurs points :

- déverrouiller ses entraves le plus tôt possible
- **garder les menottes portées tant que les gardes regardent**, sinon ils attaquent immédiatement
- retirer les menottes au moment où l'on doit courir, se battre ou se faufiler, car elles réduisent vitesse et furtivité

Le statut visuel à surveiller dans l'inventaire est :

- `Looks like a Slave`

Après une fuite, il faut souvent plusieurs jours de jeu pour que la pression retombe. Changer vêtements et coiffure aide à faire tomber ce pourcentage ; le wiki conseille de viser `1%`.

#### Suppression immédiate du statut

Si vous n'êtes pas en mauvais termes avec les `Anti-Slavers`, parler à `Grey` peut retirer immédiatement le statut d'esclave / ex-esclave.

#### Recrues esclaves

Un esclave libéré peut :

- vous suivre temporairement comme allié
- rejoindre l'escouade
- s'enfuir

Le wiki note qu'un esclave a généralement peu de chances de rejoindre le joueur si la somme `Strength + Dexterity + Toughness` dépasse `75`.

### 9.11. Contrebande

La contrebande concerne surtout les biens illégaux importés ou détenus dans certaines villes.

#### Cas canonique : `Hashish`

Le wiki décrit `Hashish` comme une drogue illégale dans la majorité des villes :

- valeur de base : `150 Cats`
- poids : `1`
- taille : `3x2`

Elle est illégale dans la plupart des villes et peut faire arrêter le personnage s'il est pris en train de la transporter.

#### Interdictions confirmées

Le wiki confirme explicitement pour les `United Cities` :

- `Hashish` illégal
- `Hemp` illégal
- `Bloodrum` illégal
- les bâtiments liés au `Hemp` ou à sa transformation peuvent déclencher un `Drug Bust`

La page `Hashish` confirme aussi que la `Holy Nation` achète avec fort markup, mais traite la substance comme illégale.

#### Revente et circuits

- les `Shinobi Thieves` peuvent servir de receleurs, mais achètent à prix réduit
- `Hashish` ne peut pas être vendu à une `Thief Fence` de bar ; il faut le `Shinobi Trader` dans une tour `Shinobi`
- des villes comme `Flats Lagoon` sont beaucoup plus intéressantes car des marchands ordinaires y achètent la marchandise avec un gros markup

#### Multiplicateurs de vente documentés pour `Hashish`

| Faction / lieu | Markup |
|---|---:|
| `Shek Kingdom` (`Admag`, `Squin`, `Last Stand`) | `350%` |
| `The Holy Nation` (`Bad Teeth`, `Blister Hill`, `Stack`) | `400%` |
| `Slave Traders` (`Eyesocket`, `Slave Markets`, etc.) | `600%` |
| `United Cities` (`Bark`, `Heft`, `Heng`, `Sho-Battai`, `Stoat`) | `1200%` |
| `United Cities` (`Clownsteady`, `Drifter's Last`, `Catun`) | `500%` |
| `Flats Lagoon`, `Mourn`, `Manhunter Base` sous contrôle mercenaire | `400%` |

Nuance indispensable :

- si vous vendez via les `Shinobi Thieves`, leur achat à demi-prix réduit fortement le gain réel
- un markup `1200%` vendu au receleur `Shinobi` revient en pratique à un rendement fortement amputé

### 9.12. Boucles d'entraînement sûres et risquées

| Compétence | Boucle | Risque |
|---|---|---|
| `Stealth` | furtivité autour de neutres / hostiles | faible à moyen |
| `Thievery` | objets au sol, puis conteneurs proches | moyen |
| `Lockpicking` | `Locksmith Training Box`, cages faciles | faible |
| `Assassination` | mannequins `Shinobi`, prisonniers en cage | moyen à élevé |
| Évasion d'esclave | entraînement complet de fuite | élevé mais très rentable |

### 9.13. Principes stratégiques d'infiltration

- commencer par `Stealth`, puis monter `Lockpicking`, ensuite `Thievery`, puis `Assassination`
- ne pas surcharger un infiltrateur : le poids ruine discrétion, mobilité et retraite
- utiliser l'obscurité et les angles avant de compter sur les statistiques
- un uniforme n'est pas une immunité ; c'est une fenêtre temporaire
- une prime modérée peut se gérer ; une prime notoire restructure totalement les routes de voyage
- dans les régimes esclavagistes, prison et esclavage sont deux états voisins, pas deux systèmes séparés

### Synthèse stratégique

- la furtivité de `Kenshi` est un système de **gestion d'exposition**, pas d'invisibilité magique
- le meilleur voleur n'est pas celui qui réussit un clic de vol, mais celui qui sort vivant de la juridiction ennemie
- `Lockpicking` est le socle de toutes les sorties de secours
- `Assassination` devient vraiment forte quand elle désorganise des points de contrôle, des portes et des gardes-clés
- la police, les primes et l'esclavage donnent au jeu une vraie dimension de contrôle territorial et social
- la contrebande est surtout un problème de **route**, pas seulement de prix d'achat / vente

### Résumé opérationnel de la Partie 9

| Point clé | À retenir |
|---|---|
| `Stealth` | affecté par blessures, poids, lumière, distance, couvert |
| `Assassination` | `Toughness` de la cible compte double dans la résistance |
| `Thievery` | pas d'XP si chance de réussite `>= 98%` |
| Revente d'objet volé à la victime | `20% + (0.42 x Thievery)%` |
| `Lockpicking` | max `90%`, min `5%` pour tenter |
| Formule `Lockpicking` | `90 / (2^(Complexité - Lockpicking/10))` |
| Prison | malus `-10 Lockpicking` quand emprisonné |
| Prime notoire | au-dessus de `c.10,000` |
| Caution | `2x` la valeur de la prime |
| Déguisement percé | cooldown d'environ `250 s` |
| Esclavage | remplace les jobs par `Obedient Slave` |
| `Hashish` | contrebande majeure, très lucrative mais fortement policière |

## Partie 10 - Économie et logistique

L'économie de `Kenshi` repose sur une idée simple : il n'y a pas de "profession" fixe ni de revenu passif garanti. Le joueur transforme du temps, du risque, des ressources et du transport en `Cats`.

Les grandes sources d'enrichissement sont :

- le commerce direct en ville
- le minage et la vente de matières premières
- la transformation industrielle
- la contrebande
- la récupération / revente de butin
- le commerce spécialisé via longs trajets

La logistique est ce qui fait la différence entre une activité rentable sur le papier et une activité réellement soutenable sur la carte.

### 10.1. Monnaie (`Cats`) et cycle économique du joueur

`Cats` est la monnaie standard du monde de `Kenshi`.

Le cycle économique réel du joueur suit généralement cette séquence :

1. acquisition d'un bien ou d'une matière
2. transport
3. éventuelle transformation
4. vente à une ville / une faction / un receleur adapté
5. réinvestissement en nourriture, matériel, animaux, recherche, infrastructure ou équipement

#### Ce que le jeu facture réellement

Une escouade recrutée de manière permanente ne reçoit pas de salaire périodique classique. Le coût réel vient surtout de :

- la nourriture
- les kits médicaux et robotiques
- les bolts de `Crossbows`
- les matériaux de construction
- les achats de recherche, plans, cartes et équipements
- les pertes logistiques : sacs, animaux, cargaison saisie, morts, amputations

Conclusion :

- le "profit" utile n'est pas seulement ce qui entre en `Cats`
- c'est ce qui reste après avoir maintenu la mobilité, la survie et l'infrastructure

### 10.2. Commerce de ville

Le wiki regroupe les marchands de `Kenshi` dans plusieurs grandes catégories :

| Type de marchand | Rôle principal |
|---|---|
| `Travel Supplies Shop` | sacs, matériel de voyage, survie |
| `Trade Goods Trader` | marchandises de commerce et matières diverses |
| `Thief Fence` | objets volés / circuits criminels |
| `Farm Shop` | produits agricoles |
| `General Item Trader` | marchand généraliste |
| `Equipment Shops` | armes, armures, équipement |
| `Bars` | nourriture, recrutement, sociabilité locale |

#### Lecture pratique

- les `Bars` sont des pivots de début de partie : nourriture, informations locales, recrutement
- les `Trade Goods Trader` sont centraux pour les routes commerciales
- les `Equipment Shops` servent autant à l'achat qu'à l'écoulement partiel du butin
- les `Thief Fence` et `Shinobi` sont une couche économique à part, liée au crime

#### `Trade Cultures`

Le wiki insiste sur un point essentiel : les villes n'ont pas seulement des boutiques, elles ont aussi une `Trade Culture`.

Une `Trade Culture` détermine notamment :

- quels objets peuvent apparaître dans les stocks
- quelles marchandises ou quels bâtiments sont illégaux
- quelles différences existent entre deux boutiques portant pourtant le même nom générique

Autrement dit :

- une boutique `United Cities` n'est pas économiquement identique à une boutique `Holy Nation`
- la légalité fait partie de l'économie, pas seulement du système criminel

### 10.3. Fonctionnement des stocks marchands et rafraîchissement

Le wiki documente surtout le **principe** des stocks marchands plutôt qu'une formule unique simple.

#### Ce qui est confirmé

- les stocks proviennent de `vendor lists`
- ces listes dépendent du type de boutique et de la `Trade Culture`
- les boutiques n'ont donc pas toutes les mêmes objets, même si elles appartiennent à la même grande famille

#### À propos du restock

Le wiki ne présente pas, sur une page généraliste unique, un timer universel simple du type "toutes les boutiques se réinitialisent exactement à X heures".

Ce qu'il faut retenir sans extrapoler :

- le restock dépend des données de boutique
- certaines pages spécifiques de marchands documentent leurs propres rythmes
- il ne faut pas supposer qu'un seul délai s'applique à tout le monde

#### Conséquence pratique

- pour acheter en série, mieux vaut connaître **les villes** que seulement **les catégories de boutique**
- pour vendre en gros, le facteur limitant n'est pas toujours le prix, mais le capital disponible chez le marchand

### 10.4. Prix d'achat / vente et facteurs de rentabilité

Le wiki donne une règle fondamentale :

- les `Trade Goods` s'achètent et se vendent à leur **valeur pleine**
- la plupart des autres objets, surtout les `Weapons` et `Equipment`, se revendent pour **beaucoup moins**

#### Règles sûres

- la valeur d'une marchandise de commerce varie de ville en ville
- cette variation est aléatoire dans une fourchette de `+/- 30%` autour de la valeur de base
- certaines villes ont en plus des modificateurs supplémentaires sur certaines marchandises

#### Objets volés

- les `Trade Goods` volés se vendent à **moitié prix**, comme la plupart des autres objets volés

#### Conséquence économique majeure

Deux objets occupant le même espace d'inventaire n'ont pas la même valeur logistique :

- un `Trade Good` est conçu pour voyager
- une arme ou une armure est souvent bien meilleure pour équiper l'escouade que pour être vendue

### 10.5. Valeur d'un objet

La valeur marchande pratique d'un objet dépend de plusieurs couches.

#### 1. Catégorie

Le facteur le plus important est souvent la catégorie :

- `Trade Goods` : excellents objets de commerce
- `Weapons` / `Equipment` : beaucoup moins intéressants en simple revente
- objets volés : pénalisés par statut et circuits de vente

#### 2. Ville et culture marchande

- même objet, prix différent selon la ville
- variation standard possible de `+/- 30%`
- modificateurs régionaux additionnels sur certaines marchandises

#### 3. Illégalité

Une marchandise peut être très rentable sur le papier mais pratiquement invendable ou très risquée selon la juridiction.

#### 4. Qualité / état

Pour les objets d'équipement, la qualité et l'état comptent évidemment sur le plan d'usage. En revanche, le wiki de synthèse économique documente surtout la supériorité commerciale des `Trade Goods` plutôt qu'une formule publique générale de revente couvrant tous les cas d'usure et de qualité.

Conclusion sûre :

- pour faire du commerce, raisonner d'abord en `Trade Goods`
- pour l'équipement, raisonner d'abord en utilité tactique

### 10.6. Commerce local vs caravanes longue distance

#### Commerce local

Avantages :

- trajet court
- risque faible
- rotation rapide
- adapté au début de partie

Inconvénients :

- marge limitée
- faible volume
- saturation rapide du pouvoir d'achat local

#### Longues caravanes

Avantages :

- exploitation des différentiels de prix régionaux
- meilleur usage des animaux de bât
- rentabilité potentiellement très élevée sur les `Vices` et autres marchandises à fort markup

Inconvénients :

- temps de trajet
- exposition aux raids, à la faim et aux contrôles
- immobilisation de capital pendant le transport

### 10.7. Minage : cuivre, fer et travail manuel

`Labouring` est la compétence qui affecte le travail manuel général, notamment :

- le minage
- l'utilisation de machines simples ou industrielles

#### Multiplicateurs raciaux de progression en `Labouring`

Le wiki indique :

- bonus (`1.2x`) : `Hive Worker Drone` et variantes équivalentes `Deadhive` / `Southern Hive Worker`
- malus (`0.8x`) : `Hive Prince`, `Scorchlander`, `Shek` et variantes associées

#### `Copper`

Le wiki décrit `Copper` comme :

- taille : `3x2`
- poids : `4`
- matière extraite via `Labouring`

Points importants :

- le cuivre exploitable en vanilla vient des `Copper outcrops`
- la prospection affiche aussi du cuivre souterrain, mais celui-ci est **inaccessible sans mod**
- le cuivre sert ensuite à l'électrique, aux alliages et à plusieurs constructions

#### `Raw Iron`

Le wiki décrit `Raw Iron` comme :

- taille : `3x2`
- poids : `9`

Le `Raw Iron` :

- s'extrait de nœuds de fer
- alimente les `Iron Refineries`
- peut aussi entrer dans d'autres chaînes (`Armour Plating`, `Spring Steel`)

#### Lecture économique du minage

- le cuivre est une matière plus légère et plus directement monétisable
- le fer brut est plus lourd mais structure toute l'industrialisation
- un mineur qui transporte seul du `Raw Iron` sur longue distance paie un coût logistique très élevé en vitesse et sécurité

### 10.8. Rendement, sécurité et automatisation

#### Rendement

Le wiki ne publie pas une formule universelle simple du rendement de chaque nœud. En revanche, il confirme les éléments suivants :

- la qualité de l'emplacement compte
- `Prospecting` sert à trouver les meilleures zones
- la vitesse et l'ampleur de l'analyse de prospection dépendent de `Science`

La fenêtre de prospection renseigne notamment :

- les ressources locales
- l'eau
- les sols
- le vent

#### Sécurité

Un gisement excellent mais situé en zone de chasse, de guerre ou de patrouilles hostiles peut être moins rentable qu'un gisement moyen en territoire sûr.

Dans `Kenshi`, la vraie rentabilité d'une mine inclut :

- la distance à la ville de vente
- le coût de protection
- la vulnérabilité des porteurs
- la stabilité du trajet

#### Automatisation du fer : `Ore Drill`

Le wiki décrit l'`Ore Drill` comme un système semi-automatisé produisant du `Raw Iron`.

Caractéristiques du premier modèle :

| Bâtiment | Ouvriers | Coût | Énergie | Efficacité |
|---|---:|---|---:|---:|
| `Ore Drill` | `2` | `25 Building Materials` | `20` | `125%` |

Points à retenir :

- le placement dépend de la prospection
- les personnages opèrent une console dédiée
- des versions supérieures existent
- l'automatisation avancée du fer arrive tard et demande toujours une vraie logistique de ravitaillement

### 10.9. Raffinage et transformation

L'économie de base devient vraiment puissante quand on cesse de vendre seulement du brut.

#### Chaîne pierre -> construction

Le wiki donne une conversion claire :

- `2 Raw Stone` -> `1 Building Materials`

Caractéristiques :

- `Raw Stone` : taille `6x4`, poids `4`
- `Building Materials` : taille `6x3`, poids `2`

#### `Stone Processor`

| Niveau | Ouvriers | Coût | Énergie | Efficacité |
|---|---:|---|---:|---:|
| `Manual Stone Processor` | `3` | `6 Iron Plates` | `0` | `40%` |
| `Stone Processor II` | `2` | `15 Iron Plates` | `10` | `60%` |
| `Stone Processor III` | `1` | `30 Iron Plates` | `15` | `80%` |
| `Stone Processor IV` | `1` | `30 Iron Plates` + `5 Electrical Components` | `20` | `100%` |
| `Stone Processor V` | `1` | `40 Iron Plates` + `10 Electrical Components` | `30` | `120%` |

Le wiki précise aussi :

- même les versions améliorées demandent encore au moins un ouvrier
- les `Hybrid Stone Mines` finissent par supprimer le besoin d'un `Stone Processor` séparé

#### Chaîne fer -> plaques

Le wiki donne l'autre conversion centrale :

- `1 Raw Iron` -> `1 Iron Plates`

#### `Iron Refinery`

| Niveau | Ouvriers | Coût | Énergie | Efficacité |
|---|---:|---|---:|---:|
| `Iron Refinery` | `2` | `10 Iron Plates` | `10` | `90%` |
| `Iron Refinery II` | `1` | `22 Iron Plates` | `20` | `100%` |
| `Iron Refinery III` | `0` | `35 Iron Plates` | `30` | `120%` |
| `Iron Refinery IV` | `0` | `50 Iron Plates` | `40` | `140%` |

Nuance importante du wiki :

- même les raffinages avancés "automatisés" requièrent encore au moins un personnage pour alimenter correctement la chaîne en minerai

#### Rôle économique des `Iron Plates`

Les `Iron Plates` sont l'un des pivots industriels du jeu :

- recherche
- énergie
- stockage
- minage
- défense
- artisanat
- hydroponie
- robotique

Autrement dit :

- vendre ses `Iron Plates` trop tôt peut ralentir tout le développement de base

### 10.10. Conteneurs et stockage

Le stockage n'est pas un confort ; c'est ce qui rend les `Jobs` fiables.

Le wiki documente des stockages spécialisés pour :

- minerai (`Storage: Ore`)
- cuivre (`Storage: Copper`)
- plaques de fer (`Storage: Iron Plates`)
- matériaux de construction (`Storage: Building Materials`)
- pierres (`Storage: Stones`)
- nourriture et ingrédients
- armes, armures, composants, drogues, tissus, peaux, etc.

#### Pourquoi c'est capital

- sans stockage ciblé, un travailleur transporte mal ou s'arrête souvent
- avec stockage dédié, la boucle `mine -> dépôt -> transformation -> re-stockage` devient stable

#### Règle pratique

- stocker le brut près de l'extraction
- stocker l'intermédiaire près de la machine de transformation
- stocker le produit fini près de la sortie logistique ou du chantier

### 10.11. Transport de marchandises

La logistique de transport se joue sur trois axes :

- poids
- volume
- vitesse réelle sur la route

#### Port manuel

Avantages :

- pas d'achat initial d'animal
- simple à mettre en place

Inconvénients :

- saturation rapide
- baisse de vitesse
- exposition individuelle forte

#### Sacs et empilement

Les sacs ne servent pas uniquement à "porter plus". Ils changent la valeur logistique d'une marchandise, surtout quand celle-ci peut être empilée.

#### `Pack Bull`

Le wiki précise :

- empilement de `Trade Goods` jusqu'à `5`
- pas de lanterne intégrée
- bonne compatibilité avec des approches discrètes par rapport au `Garru`

Le `Pack Bull` garde aussi ses cornes, ce qui lui donne une vraie utilité de combat en plus du transport.

#### `Garru Backpack`

Le wiki donne :

| Propriété | Valeur |
|---|---|
| Poids du sac | `6 kg` |
| Prix | `c.2,000` |
| Réduction d'encombrement | `90%` |
| Bonus/malus combat | `-4` |
| Effet `Athletics` | `1.00x` |
| Effet `Combat Speed` | `0.80x` |
| Empilement de `Trade Goods` | jusqu'à `6` |

Le `Garru Backpack` possède cependant une lanterne suspendue :

- très bon pour la logistique pure
- moins bon pour la furtivité

#### Choix logistique

| Solution | Force | Faiblesse |
|---|---|---|
| porteur humain | mise en place immédiate | volume limité |
| `Pack Bull` | bon mix combat / transport / furtivité | capacité d'empilement un peu plus basse que `Garru` |
| `Garru` | excellente mule commerciale | lanterne pénalisante en infiltration |

### 10.12. Vente au comptoir (`Shop Counter`)

Le `Shop Counter` permet à des PNJ d'acheter des objets dans un bâtiment du joueur.

#### Conditions documentées

- il faut avoir recherché `Public Sales`
- le bâtiment et la ville doivent être ouverts au public
- une boutique ne peut pas fonctionner sans comptoir

Coût du `Shop Counter` :

- `4 Building Materials`

#### Limite capitale

Le wiki est très clair :

- les PNJ n'achètent que les objets présents sur leur `shopping list`
- en pratique, ce système n'est **fiable** surtout que pour les `vices` et les `first aid kits`

Conclusion :

- le `Shop Counter` n'est pas un exutoire universel pour tout le butin du joueur
- c'est un outil spécialisé, pas un équivalent de marchand normal

### 10.13. Contrebande et marchandises régionales

La contrebande est économiquement attractive parce qu'elle combine :

- forte demande
- gros markups régionaux
- nombre limité d'acheteurs
- risque policier

#### `Hashish`

Éléments confirmés par le wiki :

- base de valeur autour de `150 Cats` selon la page dédiée
- poids `1`
- taille `3x2`
- illégal dans la plupart des villes
- extrêmement rentable hors zone de production

Markups documentés :

| Zone / faction | Markup `Hashish` |
|---|---:|
| `Shek Kingdom` | `350%` |
| `The Holy Nation` | `400%` |
| `Slave Traders` | `600%` |
| grandes villes `United Cities` (`Bark`, `Heft`, `Heng`, `Sho-Battai`, `Stoat`) | `1200%` |
| `Catun`, `Clownsteady`, `Drifter's Last` | `500%` |
| `Flats Lagoon`, `Mourn`, `Manhunter Base` sous contrôle mercenaire | `400%` |

#### Nuances cruciales

- les `Shinobi` peuvent acheter, mais avec une forte coupe économique
- `Hashish` ne peut pas être vendu à une `Thief Fence` de bar ; il faut le `Shinobi Trader` d'une tour `Shinobi`
- vendre à une vraie ville acheteuse est souvent meilleur que de vendre à un receleur

#### `United Cities`

Le wiki confirme explicitement l'illégalité de :

- `Hashish`
- `Hemp`
- `Bloodrum`
- bâtiments de production liés au `Hemp`

Cela signifie que la chaîne économique du chanvre dans les `United Cities` pose un problème **de production**, **de possession** et **de transport**.

### 10.14. Vol rentable vs commerce légal

#### Commerce légal

Avantages :

- stable
- compatible avec les villes et les gardes
- très bon pour développer une base ou une caravane

Inconvénients :

- demande du capital initial
- dépend du marché local

#### Vol

Avantages :

- très fort accélérateur de début de partie si maîtrisé
- permet d'accéder à du matériel hors budget

Inconvénients :

- exposition judiciaire
- objets volés vendus à moitié prix dans beaucoup de cas
- besoin fort en `Stealth`, `Thievery`, `Lockpicking`

Conclusion économique :

- voler de l'équipement pour l'utiliser soi-même est souvent plus rentable que le voler pour le revendre
- voler des `Trade Goods` perd une partie de l'intérêt commercial à cause de la pénalité de revente

### 10.15. Revente d'équipement ennemi et pièges de rentabilité

Le piège classique du débutant est de confondre :

- "objet cher à l'achat"
- et "objet rentable à la revente"

Le wiki rappelle que les `Trade Goods` sont conçus pour conserver leur pleine valeur marchande, contrairement à la plupart des armes et armures.

#### Conséquence pratique

- le butin d'ennemis est excellent pour équiper l'escouade
- il est correct pour faire un appoint de trésorerie
- il est moins efficace comme modèle commercial principal qu'une vraie route de marchandises

#### Pièges fréquents

- remplir son inventaire d'armures lourdes médiocres
- transporter des armes volumineuses à faible rendement en `Cats` par case
- confondre volume de butin et valeur de caravane

### 10.16. Coût réel d'une escouade et logistique alimentaire

Une escouade ne coûte pas des salaires, mais elle consomme en permanence :

- de la nourriture
- du temps de déplacement
- de la place d'inventaire
- des soins
- des remplacements de matériel

Plus une escouade grossit :

- plus le commerce à pied devient inefficient
- plus les animaux, dépôts, relais et bases avancées prennent de la valeur

En d'autres termes :

- l'économie de `Kenshi` est une économie de **débit logistique**
- la faim est une taxe mobile

### 10.17. Modèles économiques

#### Mineur débutant

Profil :

- une ou deux unités
- vente locale
- peu d'investissement

Logique :

- faible barrière d'entrée
- progression lente mais stable

#### Caravane commerciale

Profil :

- plusieurs porteurs ou bêtes de somme
- achat dans une zone, vente dans une autre

Logique :

- exploiter les différentiels régionaux
- dépend fortement de la route et de la sécurité

#### Base industrielle

Profil :

- extraction + raffinage + stockage + défense

Logique :

- moins de dépendance au marché pour les intrants
- excellente puissance de long terme
- coûts d'installation élevés

#### Contrebandier

Profil :

- petit volume, forte marge

Logique :

- gagne sur la valeur par case et par kilo
- perd très fort si contrôlé, identifié ou intercepté

### 10.18. Synthèse stratégique

- les `Trade Goods` sont la vraie base du commerce pur, car ils conservent leur pleine valeur marchande
- le minage finance le début de partie, mais la transformation finance le milieu de partie
- le `Raw Iron` fonde l'industrie ; le cuivre soutient surtout les chaînes électriques et certains crafts spécialisés
- la meilleure économie n'est pas toujours celle qui a la plus grosse marge unitaire, mais celle qui a le meilleur rapport **marge / sécurité / transport**
- un `Shop Counter` n'est pas une boutique magique : il dépend du comportement d'achat des PNJ
- une base rentable est d'abord une base dont les `Jobs` et les stockages forment des boucles stables
- les longues routes commerciales enrichissent, mais elles créent aussi des dépendances logistiques lourdes

### Résumé opérationnel de la Partie 10

| Point clé | À retenir |
|---|---|
| `Trade Goods` | s'achètent et se vendent à pleine valeur |
| Variation locale des prix | `+/- 30%` autour de la valeur de base, avec modificateurs régionaux possibles |
| Objet volé | revente souvent à `50%` |
| `Labouring` | gouverne minage et machines simples |
| `Copper` | taille `3x2`, poids `4`, bon pour vente et électrique |
| `Raw Iron` | taille `3x2`, poids `9`, pivot industriel lourd |
| `Raw Stone -> Building Materials` | `2 -> 1` |
| `Raw Iron -> Iron Plates` | `1 -> 1` |
| `Ore Drill` | `2` ouvriers, `25 Building Materials`, `20` énergie, `125%` efficacité |
| `Shop Counter` | fiable surtout pour `vices` et `first aid kits` |
| `Pack Bull` | empile les `Trade Goods` jusqu'à `5`, sans lanterne |
| `Garru Backpack` | empile jusqu'à `6`, mais lanterne pénalisante pour la furtivité |
| `United Cities` | `Hashish`, `Hemp`, `Bloodrum` et bâtiments de chanvre illégaux |
| Vrai coût d'escouade | nourriture + soins + logistique, pas salaire fixe |

## Partie 11 - Recherche et artisanat

La recherche transforme une escouade qui survit en une faction qui produit. Dans `Kenshi`, les vraies marches de puissance passent souvent moins par les statistiques de combat pures que par :

- l'accès à de nouveaux `Research Bench`
- les `Tech Levels`
- les artefacts de recherche rares
- les chaînes d'artisanat capables de convertir des matières brutes en équipement, nourriture, alcool, médecine ou composants

Cette partie traite donc de la logique "débloquer -> fabriquer -> monter en qualité -> stabiliser la production".

### 11.1. `Research Bench` et niveaux de recherche

Le `Research Bench` est le poste central qui permet à un personnage orienté `Science` d'étudier les `Technologies`.

#### Principes fondamentaux

- chaque augmentation de `Tech Level` ouvre l'accès à un nouveau palier de recherche
- les `Research Bench` de niveau 2 et plus peuvent être **upgradés** directement vers le niveau supérieur
- il n'est pas nécessaire de détruire l'ancien banc et d'en reconstruire un nouveau

Le wiki précise aussi :

- on peut rechercher depuis plusieurs bancs en parallèle
- cela donne des **rendements décroissants** sur la vitesse totale de recherche

#### Progression des bancs

| Banc | Coût | Énergie | Efficacité |
|---|---|---:|---:|
| `Research Bench II` | `10 Iron Plates` | `0` | `90%` |
| `Research Bench III` | `20 Iron Plates` | `10` | `95%` |
| `Research Bench IV` | `25 Iron Plates` | `15` | `100%` |
| `Research Bench V` | `30 Iron Plates` | `25` | `105%` |
| `Research Bench VI` | `35 Iron Plates` | `30` | `110%` |

#### `Tech Levels`

Le wiki insiste sur le rôle des `Tech Levels` :

- ils servent de verrou de progression
- ils empêchent l'accès immédiat aux technologies de fin de partie comme `Hydroponics` ou `Automated Mining Tech`
- on commence avec le `Small Research Bench` au `Tech Level I`

Conclusion :

- une base sans montée de `Tech Level` plafonne très vite, même si elle a des ressources

### 11.2. Ressources de recherche

Les recherches consomment plusieurs types d'artefacts.

#### `Book`

`Book` est l'artefact de recherche le plus commun.

| Propriété | Valeur |
|---|---|
| Type | `Research Artifact` |
| Poids | `1` |
| Taille | `2x2` |
| Valeur | `327` |

Sources confirmées :

- `Adventure Traders`
- `Construction Traders`
- `Hive Traders`
- `Trade Goods Traders`
- caravanes errantes
- nombreuses ruines et tours

Le wiki donne un total global :

- `306 Books` pour tout rechercher

#### `Ancient Science Book`

Rôle :

- recherches avancées

Particularités :

- illégal dans la `Holy Nation`
- vendu seulement par très peu de boutiques, notamment `Scraphouse` et `Travel and Repairs Shop`

Total global :

- `154 Ancient Science Book`

#### `Engineering Research`

Rôle :

- déverrouiller des recherches avancées orientées bâtiments / infrastructure / industrie

Total global :

- `19 Engineering Research`

Le wiki indique des spawns quasi garantis dans :

- `Post-Ancient Workshop`
- `Workshop Complex`
- `Deadland Workshop`

#### `AI Core`

Rôle :

- technologies de très haut niveau

Exemples donnés par le wiki :

- `Tech Level 6`
- `Hydroponics`
- recherches avancées de membres robotiques
- tourelles lourdes
- automatisation minière avancée
- `Hybrid Stone Mine`
- `Edgewalkers`

Total global :

- `32 AI Cores`

Particularités :

- illégal dans la `Holy Nation`
- disponible en très petit nombre dans certaines ruines / dômes / `Scraphouse`

### 11.3. Arbre de recherche : logique réelle

Le joueur ne recherche pas "de la puissance" de manière abstraite. Il choisit quels goulots d'étranglement il veut casser.

#### Grandes familles de recherche

- infrastructure de base
- énergie
- agriculture
- raffinage
- défense
- artisanat d'armes et d'armures
- médecine
- robotique
- automatisation

#### Ordre logique fréquent

1. `Tech Level` et bancs supérieurs
2. stockage et infrastructure de base
3. énergie minimale
4. raffinage et production utiles
5. défense et sécurité de base
6. artisanat spécialisé
7. automatisation et recherches artefactes

#### Lecture correcte du système

- ce n'est pas la rareté d'une ressource qui dicte seule l'ordre de recherche
- c'est la question : **quelle chaîne me manque pour arrêter d'acheter ce que je consomme ?**

### 11.4. Artisanat d'armes (`Weapon Smith`)

`Weapon Smith` affecte :

- la vitesse de fabrication
- la qualité des armes produites

Le wiki confirme :

- la compétence ne monte qu'en fabriquant activement des armes
- l'obscurité et les blessures dégradent la qualité

#### Multiplicateurs raciaux d'XP

- bonus : `Scorchlander`, `P4 Unit`
- malus : `Hive Soldier Drone` et variantes associées

#### Grades d'armes par niveau de forgeron

| Qualité | Niveau |
|---|---:|
| `Rusted Junk` | `1` |
| `Rusting Blade` | `10` |
| `Mid-Grade Salvage` | `15` |
| `Old Refitted Blade` | `20` |
| `Refitted Blade` | `25` |
| `Catun No.1` | `30` |
| `Catun No.2` | `35` |
| `Catun No.3` | `40` |
| `Mk I` | `50` |
| `Mk II` | `55` |
| `Mk III` | `60` |
| `Edge Type 1` | `70` |
| `Edge Type 2` | `75` |
| `Edge Type 3` | `80` |

Limites importantes du wiki :

- `Edge Type 2` ne se produit pas de façon constante : il faut un `critical success`
- `Edge Type 3` et `Meitou` ne sont pas craftables normalement en vanilla

#### Verrous technologiques

La qualité n'est pas gouvernée uniquement par le skill :

- le niveau de banc compte
- la recherche de `Smithing Tech` compte

L'arbre `Smithing Tech` déverrouille notamment :

- `Basic Weapon Grades`
- `Advanced Weapon Grades`
- `Advanced Weapon Smithing`
- `Edgewalkers`

#### Rentabilité

Le wiki donne un tableau de rentabilité brute par matériau. Il en ressort surtout que :

- toutes les armes ne se valent pas commercialement
- la rentabilité en `Cats` par matériau n'est pas la même que la rentabilité en `Cats` par **espace d'inventaire**

### 11.5. Artisanat d'armures (`Armour Smith`)

`Armour Smith` affecte :

- la vitesse de fabrication
- la qualité des armures produites

Différence majeure avec les armes :

- contrairement au `Weapon Smith`, les grades d'armure **ne nécessitent pas** de recherche supplémentaire pour débloquer les hautes qualités
- la qualité dépend surtout du niveau du forgeron, avec une petite part aléatoire

#### Facteurs qui dégradent la qualité

- obscurité
- blessures au `Chest` et au `Stomach`

#### Multiplicateurs raciaux d'XP

- bonus : `Scorchlander`, `P4 Unit`
- malus : `Hive Soldier Drone` et variantes associées

#### Matières de l'armurier

Le wiki liste quatre grandes sources de matériaux :

- `Fabric Looms`
- `Leather Tanning Bench`
- `Chainmail Sheet Fabrication Bench`
- `Plate Beating Station`

#### Formule de vitesse

Le wiki fournit la formule :

`Armoursmithing speed = 0.5 + 0.009 x niveau d'Armour Smith`

Et la formule d'artisanat d'armure :

`heures = 1.3 x materials x slot x type / Armoursmithing speed`

Multiplicateurs de slot :

| Slot | Multiplicateur |
|---|---:|
| `Head` | `0.6x` |
| `Armour` | `1x` |
| `Shirt` | `3x` |
| `Pants` | `0.45x` |
| `Boots` | `0.5x` |

Multiplicateurs de matériau principal :

| Type | Multiplicateur |
|---|---:|
| `Fabrics` | `1x` |
| `Leather` | `1x` |
| `Chainmail Sheets` | `2x` |
| `Armour Plating` | `1x` |

#### Grades d'armure

| Qualité | Niveau |
|---|---:|
| `Prototype` | `0` |
| `Shoddy` | `20` |
| `Standard` | `40` |
| `High` | `60` |
| `Specialist` | `80` |
| `Masterwork` | via critiques très hauts niveaux |

Le wiki précise :

- `Masterwork` n'est pas affiché comme résultat de base normal
- on peut y arriver via `critical success`
- à très haut niveau, on peut en produire de manière fiable

#### Lecture stratégique

- l'armurier a souvent une meilleure courbe d'autonomie de faction que le forgeron d'armes
- fabriquer ses armures défensives change immédiatement la résistance opérationnelle de l'escouade

### 11.6. Robotique et fabrication de membres

La fabrication robotique s'appuie sur deux étages :

- `Robotics Bench` pour les composants
- `Skeleton Limb Bench` pour les membres eux-mêmes

Le wiki confirme :

- pas de `Blueprints` pour les membres
- les déblocages viennent de la branche `Crafting Tech`
- `Economy limbs` : disponibilité à `Tech Level 4`
- `Skeleton limbs` : `Tech Level 5`
- le reste : `Tech Level 6`

#### Qualité fabriquée

La qualité dépend de :

- `Robotics`
- l'état physique de l'artisan
- l'éclairage
- une part aléatoire

Différence importante par rapport aux autres métiers :

- un roboticien peut atteindre un niveau où la production max quality devient fiable

#### Exceptions

Le wiki précise que :

- tous les membres robotiques sont craftables sauf `Steady Arm` et `Thief's Arm`

#### Rôle industriel

La robotique n'est pas juste une branche "soin avancé". C'est aussi :

- une production de composants
- un convertisseur de ressources rares en bonus de performance
- un pivot de fin de partie pour les builds spécialisés

### 11.7. Cuisine, alcool et production consommable

`Cooking` détermine la vitesse à laquelle un personnage :

- cuisine la nourriture
- brasse les boissons

Le wiki précise que le skill monte en :

- cuisinant
- brassant alcool et boissons

#### Multiplicateurs raciaux d'XP

- bonus : `Greenlander`, `Cannibal`
- malus : `Hive Worker Drone`, `Hive Soldier Drone`, `Scorchlander` et variantes associées

#### Bâtiments liés à `Cooking`

- `Cooking Stove`
- `Sake Still`
- `Grog Machine`
- `Rum Still`

#### Recherches liées

Le wiki cite :

- `Cooking`
- `Baking`
- `Advanced Cooking`
- `Desert Cooking`

#### Important

La partie nutritionnelle détaillée a déjà été posée dans la partie survie. Ici, l'enjeu principal est productif :

- convertir la récolte en nourriture plus exploitable
- réduire la dépendance aux achats de bars
- créer des chaînes commerciales à base d'alcool ou de denrées transformées

### 11.8. Fabrication d'alcool, drogues et biens commerciaux

Certaines productions sont d'abord des consommables ; d'autres sont de vraies machines à `Cats`.

#### `Grog Machine`

Le wiki confirme :

- recherche : `Grog Distillation` au `Tech Level 2`
- coût du bâtiment : `3 Iron Plates`
- ouvriers : `1`
- recette : `20 Wheatstraw + 1 Water -> 1 Grog`
- la machine entraîne `Cooking`

Attention pratique explicitement notée par le wiki :

- mettre le cuisinier en travail automatique sur le `Grog` peut vider très vite les réserves de `Wheatstraw`

#### `Rum Still`

Le wiki confirme :

- recherche : `Rum Brewing`
- coût : `3 Iron Plates`
- ouvriers : `1`
- consommation : `20 Cactus + 1 Water`
- production : `Cactus Rum`
- consommation électrique : `5`

#### `Hashish`

La page `Hashish Production` rappelle le point central :

- la production de `Hashish` est dangereuse mais potentiellement la plus rentable

En pratique, la chaîne va avec :

- `Hemp`
- `Water`
- `Hemp Processor`

Mais cette production devient immédiatement une question politique et policière, surtout en territoire `United Cities`.

### 11.9. Goulots d'étranglement industriels

Une base ne bloque presque jamais parce qu'elle "manque de machines". Elle bloque parce qu'une ressource ou une couche logistique casse la chaîne.

#### Goulots classiques

- énergie insuffisante
- transport interne trop lent
- absence de stockage spécialisé
- manque d'ouvriers
- manque de matières intermédiaires (`Iron Plates`, tissus, `Armour Plating`, `Chainmail Sheets`, composants robotiques)
- rareté des artefacts de recherche

#### Deux goulots particulièrement traîtres

1. **l'éclairage**
   - il ne sert pas qu'au confort
   - il protège directement la qualité de production des smiths et roboticiens

2. **les matériaux intermédiaires**
   - le minerai brut n'est pas le vrai carburant de la base
   - ce sont les produits semi-finis correctement stockés et distribués

### 11.10. Priorités de recherche recommandées selon style de jeu

#### Escouade nomade

À privilégier :

- médecine
- stockage mobile minimal
- artisanat léger utile
- réparations et robotique si escouade mixte

#### Base d'autonomie

À privilégier :

- `Tech Level`
- énergie
- raffinage (`Iron Plates`, matériaux)
- agriculture / cuisine
- stockage
- défenses seulement une fois la base capable de tenir ses consommations

#### Faction artisanale

À privilégier :

- `Smithing Tech`
- bancs spécialisés
- éclairage
- chaîne textile / cuir / plaques / acier

#### Faction techno-fin de partie

À privilégier :

- accès aux artefacts
- `Tech Level 6`
- robotique
- automatisation avancée
- `Hydroponics`

### Synthèse stratégique

- dans `Kenshi`, la recherche est une mécanique de déverrouillage de chaînes, pas juste un arbre de bonus
- les `Books` ouvrent le jeu ; les `Ancient Science Books`, `Engineering Research` et `AI Cores` ouvrent le vrai milieu / fin de partie
- la qualité artisanale dépend autant du skill que des conditions de travail, surtout la lumière et l'absence de blessures
- l'artisanat d'armes est plus verrouillé par la techno ; l'artisanat d'armures dépend davantage du forgeron lui-même
- la robotique est une branche industrielle complète, pas seulement une extension médicale
- les bases qui "ne produisent rien" ont souvent un problème de chaîne intermédiaire, pas de machine finale

### Résumé opérationnel de la Partie 11

| Point clé | À retenir |
|---|---|
| `Research Bench` | plusieurs bancs possibles, mais rendements décroissants |
| `Research Bench II -> VI` | de `90%` à `110%` d'efficacité |
| `Books` | `306` pour tout rechercher |
| `Ancient Science Book` | `154` pour tout rechercher, illégal en `Holy Nation` |
| `Engineering Research` | `19` pour tout rechercher |
| `AI Core` | `32` pour tout rechercher, requis pour `Tech Level 6` et techno avancée |
| `Weapon Smith` | qualité bloquée par skill + banc + recherche |
| `Edge Type 3` / `Meitou` | non craftables normalement en vanilla |
| `Armour Smith` | haute qualité dépend surtout du smith, pas d'un verrou de grade par recherche |
| `Armoursmithing speed` | `0.5 + 0.009 x niveau` |
| `Robotics` | pas de blueprints de membres, déblocages via `Crafting Tech` |
| `Grog Machine` | `20 Wheatstraw + 1 Water -> 1 Grog` |
| `Rum Still` | `20 Cactus + 1 Water -> 1 Cactus Rum` |
| Goulot industriel fréquent | énergie, lumière, stockage, intermédiaires, main-d'oeuvre |

## Partie 12 - Construction de base et automatisation

Construire un `Outpost` dans `Kenshi` ne consiste pas seulement à poser des murs. Une base viable doit résoudre en même temps :

- l'accès aux ressources
- la sécurité
- l'énergie
- l'eau
- la nourriture
- les boucles de `Jobs`
- la pression politique de la région

Le vrai enjeu n'est donc pas "peut-on construire ici ?", mais plutôt : **peut-on y vivre, produire et survivre sans microgestion permanente ?**

### 12.1. Conditions de fondation d'un `Outpost`

Le wiki rappelle une règle simple :

- la construction d'un vrai `Outpost` se fait **hors des villes**
- en ville, seules les structures intérieures dans des bâtiments achetés sont normalement autorisées

#### Conditions de départ

Pour lancer une construction extérieure :

- il faut des `Building Materials` dans l'inventaire
- il faut un emplacement valide
- il faut les technologies nécessaires si le bâtiment n'est pas de base

#### Couleurs du placement

Lors du placement :

- **vert** : pose valide
- **rouge** : pose invalide
- **bleu** : trop proche d'une ville, ou objet intérieur devant être placé dans un bâtiment

#### Limite de départ

Le wiki précise qu'un joueur qui se lance sans avoir fait de recherche préalable ne pourra, pour l'abri, construire initialement qu'une `Small Shack`.

Conclusion :

- lancer un outpost trop tôt sans recherche transforme souvent la base en chantier fragile plutôt qu'en infrastructure autonome

### 12.2. Choix du site

Le choix du site est l'acte stratégique le plus important de toute la base. Le wiki recommande explicitement de vérifier :

- le territoire
- les dangers
- les ressources
- la puissance du vent
- l'environnement agricole

#### Ressources à vérifier avec `Prospecting`

- `Copper`
- `Iron`
- qualité de l'environnement pour l'agriculture
- eau
- vent

#### Lecture correcte d'un bon site

Un bon site n'est pas celui qui a "le plus de tout", mais celui qui a une combinaison compatible avec votre projet.

| Projet | Ressources prioritaires |
|---|---|
| base d'amorçage | pierre, fer, eau minimale, sécurité |
| base commerciale | agriculture + route vers villes |
| complexe industriel | fer, cuivre, énergie, place, stockage |
| base autosuffisante | eau, sol, vent ou carburant, défense |
| base cuir / viande | proximité de faune rentable |

#### Voisinage politique

Le guide du wiki rappelle qu'il faut toujours se demander :

- qui contrôle la zone
- quels visiteurs viendront réclamer taxes, prières ou tributs
- quelles factions hostiles peuvent lancer des raids

Exemples documentés :

- `United Cities` : fiscalité
- `Holy Nation` : `Prayer Day`
- `Shek Kingdom` : `Tribute Round`
- `Hounds` : extorsion

### 12.3. Petites bases, grands bâtiments et structures utilitaires

Le mode construction répartit les bâtiments par familles, notamment :

- `Walls`
- `Storage`
- `Power`
- `Mining`
- `Lights`
- `Interior`
- `Food`
- `Farming`
- `Defence`
- `Crafting`
- `Buildings`

#### Principes d'agencement

- les petites maisons servent bien comme amorce, poste de recherche ou refuge anti-faune
- les grands bâtiments servent mieux aux chaînes de production et au stockage centralisé
- les tours deviennent surtout pertinentes quand la défense au tir et la vision prennent de la valeur

#### Règle de lecture importante

Une base n'est pas plus forte parce qu'elle a plus de bâtiments. Elle est plus forte si :

- les trajets sont courts
- les chaînes sont lisibles
- les travailleurs croisent peu de portes
- les bâtiments critiques sont protégés

### 12.4. Murs, portes et architecture défensive

Les `Defensive Walls` sont la première vraie séparation entre "camp" et "base".

#### Règles de placement des murs

Le wiki insiste sur deux points :

- les flèches bleues du mur doivent pointer vers l'extérieur
- il faut tester l'étanchéité de l'enceinte une fois la porte fermée

Méthode de test recommandée :

- fermer les portes
- ordonner à un personnage d'aller à l'extérieur
- si aucun chemin n'est trouvé, l'enceinte est probablement complète

#### Danger des obstacles naturels

Le wiki avertit :

- raccorder un mur à des rochers ou à une montagne peut laisser des passages exploitables
- une base peut "sembler" fermée tout en restant pénétrable

#### Paliers de murs

| Mur | Coût | Temps | Usage clé |
|---|---:|---:|---|
| `Makeshift Wall` | `1 Building Materials` | `1 h` | simple clôture, pas de circulation |
| `Defensive Wall II` | `2 Building Materials` | `2 h` | circulation + tourelles |
| `Defensive Wall III` | `3 Building Materials` | `3 h` | protection partielle, bonus tourelles `+10%` |
| `Defensive Wall IV` | `4 Building Materials` | `4 h` | meilleures embrasures, bonus tourelles `+20%` |

#### Paliers de portes

| Porte | Coût | Temps | `Door Condition` |
|---|---:|---:|---:|
| `Makeshift Gate` | `5 Building Materials` | `12 h` | `15` |
| `Defensive Gate II` | `10 Building Materials` | `12 h` | `30` |
| `Defensive Gate III` | `15 Building Materials` | `15 h` | `60` |
| `Defensive Gate IV` | `20 Building Materials` | `20 h` | `90` |

Conséquence stratégique :

- une base avec murs corrects mais porte médiocre reste une base à point de rupture unique

### 12.5. Tourelles et lignes de tir

La mécanique détaillée des tourelles a déjà été couverte dans la partie combat. Pour la base, le point important est architectural :

- `Defensive Wall II+` permet circulation et positions de tir
- `Defensive Wall IV` apporte les meilleures positions fixes avec embrasures
- les longues lignes de tir sont plus importantes que la simple hauteur

#### Principes pratiques

- ne pas surcharger la porte d'obstacles amis
- éviter les angles morts juste derrière la porte
- faire en sorte que l'ennemi reste longtemps sous le feu avant le contact

#### Attention à la faune

Le guide du wiki donne un cas très important :

- dans des zones comme `Gut`, des tourelles statiques peuvent agresser en continu des `Beak Things` de passage, entraînant une spirale de casse de porte et d'alertes

### 12.6. Matériaux de construction et chaînes d'approvisionnement

La construction d'outpost consomme surtout :

- `Building Materials`
- `Iron Plates`
- parfois `Copper`
- puis, plus tard, `Electrical Components`

#### Règle de chantier importante

Le wiki rappelle :

- il n'est pas nécessaire d'avoir tous les matériaux dès le départ
- les personnages avec un job d'ingénieur peuvent aller chercher automatiquement les matériaux dans vos stockages

#### Conséquence

- la vraie limite d'expansion n'est pas toujours la capacité à poser un bâtiment
- c'est souvent la capacité de la base à **alimenter le chantier en continu**

### 12.7. Énergie

L'énergie conditionne presque toutes les automatisations avancées.

Le wiki précise :

- elle est requise pour la plupart des bâtiments automatisés
- elle est aussi nécessaire à la plupart des `Research Benches` supérieurs

#### `Small Wind Generator`

| Propriété | Valeur |
|---|---|
| Coût | `4 Electrical Components` + `7 Iron Plates` |
| Temps | `2 h` |
| Sortie max | `25` |

Particularités :

- environ `+0.25 power` par `1%` de vent
- sortie presque constante
- puissance totale limitée
- peut être construit sur le toit d'un bâtiment acheté en ville

#### `Wind Generator`

| Propriété | Valeur |
|---|---|
| Coût | `8 Iron Plates` + `5 Copper` |
| Temps | `13 h` |
| Sortie max | `50` |

#### `Wind Generator II`

| Propriété | Valeur |
|---|---|
| Coût | `10 Iron Plates` + `8 Electrical Components` |
| Temps | `18 h` |
| Sortie max | `100` |

Le wiki donne aussi les seuils de fonctionnement :

| Générateur | Sortie max | Vitesse mini | Vitesse max |
|---|---:|---:|---:|
| `Small Wind Generator` | `25` | `0.89 mph` | `5.59 mph` |
| `Wind Generator` | `50` | `2.24 mph` | `11.18 mph` |
| `Wind Generator II` | `100` | `2.24 mph` | `11.18 mph` |

#### Batteries

Le wiki est explicite :

- les batteries stockent l'excédent d'énergie
- elles sont **essentielles** si vous dépendez du vent
- elles ne sont pas construites chargées

Conclusion :

- une base éolienne sans batteries n'est pas une base stable

#### Carburant et générateurs

Le wiki rappelle que `Fuel` :

- alimente les générateurs
- s'achète, se vole ou se récupère
- peut être produit via `Biofuel Distillery`

Conversions de `Fuel` documentées :

- `4 Greenfruit -> Fuel`
- `4 Hemp -> Fuel`
- `4 Wheatstraw -> Fuel`

Usage stratégique :

- le carburant est plus coûteux en main-d'oeuvre mais bien plus prévisible que le vent

### 12.8. Eau

L'eau est la deuxième base invisible de l'automatisation.

#### `Well`

Le wiki précise :

- l'efficacité dépend du lieu
- la prospection doit être utilisée avant construction
- les meilleurs résultats se trouvent souvent près des zones d'eau

#### Paliers de puits

| Puits | Coût | Ouvriers | Énergie | Efficacité |
|---|---|---:|---:|---:|
| `Well` | `5 Building Materials` | `1` | `0` | `75%` |
| `Well II` | `6 Building Materials` + `4 Iron Plates` | `0` | `8` | `100%` |
| `Well III` | `9 Building Materials` + `6 Iron Plates` | `0` | `10` | `125%` |

Conséquence :

- l'automatisation de l'eau arrive assez vite
- mais elle déplace le problème vers l'énergie

Le wiki note aussi qu'on peut automatiser l'arrosage des fermes via les `Jobs`.

### 12.9. Agriculture

`Farming` affecte :

- la vitesse de récolte
- le rendement de récolte

Le wiki précise surtout que :

- un fermier peu compétent gâche une partie de la récolte
- le rendement est multiplié par le score d'environnement de la culture

#### Environnements agricoles

Le wiki distingue trois environnements :

- `Arid`
- `Green`
- `Swamp`

Tableau de compatibilité :

| Culture | Arid | Green | Swamp |
|---|---:|---:|---:|
| `Cactus` | `100%` | `0%` | `0%` |
| `Cotton` | `0%` | `100%` | `0%` |
| `Greenfruit` | `0%` | `100%` | `0%` |
| `Hemp` | `40%` | `100%` | `100%` |
| `Riceweed` | `0%` | `0%` | `100%` |
| `Wheatstraw` | `50%` | `100%` | `0%` |

#### Dépendance à la fertilité

La croissance dépend aussi de la fertilité locale. Donc :

- un environnement compatible ne suffit pas si la fertilité est faible

#### Hydroponie

Le wiki confirme que l'`Hydroponics` :

- neutralise la dépendance à l'environnement et à la fertilité
- demande `Research Bench V`
- demande un `AI Core`

### 12.10. Chaînes alimentaires

Une base ne devient pas autonome quand elle "cultive quelque chose". Elle devient autonome quand elle ferme une chaîne complète.

#### Chaîne `Wheatstraw`

Le wiki documente clairement :

- ferme de `Wheatstraw`
- `10 Wheatstraw -> 1 Strawflour` via `Grain Silo`
- cuisson du `Strawflour` en pain via `Bread Oven`

Et `Wheatstraw` peut aussi servir à :

- `Fuel` : `4 Wheatstraw -> Fuel`
- `Grog` : `20 Wheatstraw + 1 Water -> 1 Grog`

#### Lecture stratégique

`Wheatstraw` est donc une culture extraordinairement flexible :

- pain
- alcool
- carburant

Mais cette flexibilité crée aussi un arbitrage :

- si vous faites du `Grog` ou du `Fuel`, vous retirez du débit à votre chaîne alimentaire

#### Productivité agricole documentée

Le wiki fournit les consommations en eau, temps de croissance et rendements. Exemples utiles :

| Culture | Eau/jour | Croissance | Production petite ferme |
|---|---:|---:|---:|
| `Cactus` | `2` | `24 h` | `16` |
| `Greenfruit` | `10` | `23.33 h` | `40` |
| `Hemp` | `6` | `21.6 h` | `25` |
| `Riceweed` | `10` | `15 h` | `30` |
| `Wheatstraw` | `5` | `22 h` | `25` |

### 12.11. Bêtes de somme et logistique interne

Même si les animaux ne "travaillent" pas les machines, ils changent profondément le gameplay logistique d'une base.

Ils servent à :

- relier base et ville
- absorber les pics de production
- évacuer le butin
- compenser une base isolée

Règle pratique :

- plus le site est loin des villes, plus la valeur des bêtes de somme augmente

### 12.12. `Jobs` et automatisation

Le système de `Jobs` est le cœur de l'automatisation de base.

#### Création et ordre

Le wiki rappelle :

- les jobs se donnent avec `Shift` + clic droit
- la liste est ordonnée
- le personnage tente d'exécuter les jobs du haut vers le bas
- si un job est impossible, il passe au suivant
- si un job plus prioritaire redevient disponible, il abandonne souvent le job courant pour y revenir

#### Catégories principales

- `Collection`
- `Auto-Haul`
- `Work`
- `First Aid`

#### Particularités importantes

- certains jobs, comme `Medic` et `Turret`, ont une priorité spéciale dès qu'une cible valide existe
- les jobs liés à un outpost sont ignorés si le personnage s'éloigne trop de la base
- l'esclavage remplace la liste par `Obedient Slave`

#### Boucle type saine

Une bonne boucle d'automatisation ressemble à :

1. produire
2. transporter au stockage dédié
3. alimenter la machine suivante
4. stocker le produit fini

#### Ce qui casse les jobs

- pas de stockage adapté
- trajet trop long
- énergie absente
- file de priorité mal ordonnée
- producteur et transporteur confondus sur trop d'étapes

### 12.13. Défense passive et active

Une défense de base solide combine :

- murs complets
- porte résistante
- lignes de tir
- sas ou couloir d'entrée lisible
- travailleurs non exposés

#### Défense passive

- choisir un terrain naturellement contraignant
- utiliser eau, falaises ou goulets comme ralentisseurs
- éviter les ouvertures naturelles raccordées maladroitement aux murs

#### Défense active

- tireurs sur murs
- combattants de réaction près de la porte
- fermeture de porte disciplinée
- retrait des travailleurs faibles hors zone d'entrée

Le guide mentionne par exemple que l'eau peut servir de défense naturelle dans des zones comme `Northern Coast` ou `Gut`, car elle force les ennemis à nager et rallonge leur exposition.

### 12.14. Visites et événements

Le guide d'outpost du wiki rappelle que la base recevra souvent :

- caravanes marchandes
- collecteurs de taxes
- visites religieuses
- tributs
- extorsions
- raids

#### `United Cities` : fiscalité

Le wiki documente `Tax Collector` :

- visite de samouraïs menée par un `Samurai Sergeant`
- demande standard de `3,000 Cats`
- possible hausse à `4,500 Cats` si `Tinfist` est encore libre
- `6,000 Cats` après certains retards / sanctions

Ignorer ou refuser ouvre la voie à des événements de coercition.

#### `Shek Kingdom` : `Tribute Round`

Le wiki documente :

- déclenchement possible si la base est dans le rayon d'influence shek
- prise de nourriture dans les stockages
- environ `10` items de nourriture pris par Shek si vous acceptez

#### `Holy Nation` : `Prayer Day`

Le wiki documente :

- nécessité pratique de parler avec un homme humain porteur de `The Holy Flame`
- en cas de mauvaise interaction, d'absence d'homme, ou d'interlocuteur non-humain : risque d'`Holy Nation Assault`

#### Détail important commun

Le wiki note qu'un événement fiscal ou politique détruit en route par une tierce faction peut parfois empêcher de futures visites jusqu'au prochain `Import`.

### 12.15. Influence de la région sur les raids reçus

La région ne change pas seulement vos cultures. Elle change :

- vos visiteurs
- vos ennemis
- la fréquence de pression
- la sécurité des routes

Le guide donne de nombreux exemples :

- `Okran's Pride` : sécurité relative mais forte contrainte politique `Holy Nation`
- `Shem` : assez calme mais éloigné et irrégulier en circulation
- `Gut` : ressources fortes mais pression permanente des `Beak Things`
- `Northern Coast` : bonne agriculture mais raids cannibales et raptors
- `Howler Maze` / `High Bonefields` : richesse potentielle avec menaces spécifiques

Conclusion :

- la "meilleure région" n'existe pas en absolu
- la meilleure région est celle dont les problèmes correspondent à ce que votre escouade sait déjà gérer

### 12.16. Base minimale vs complexe industriel complet

#### Base minimale

Objectif :

- survivre
- se soigner
- stocker
- produire juste assez

Composition typique :

- petit abri
- recherche
- stockage
- puits
- quelques fermes
- mur et porte simples

#### Complexe industriel

Objectif :

- extraire
- raffiner
- fabriquer
- défendre
- commercer

Composition typique :

- plusieurs filières parallèles
- énergie redondante
- batteries
- stockages spécialisés
- agriculture + transformation
- artisanat spécialisé
- défense structurée sur murs/tourelles

#### Bascule entre les deux

Le moment critique est quand la base cesse d'être un "refuge" et devient un "système". À partir de là, la moindre panne de :

- courant
- eau
- stockage
- transport

se répercute sur plusieurs chaînes à la fois.

### 12.17. Erreurs classiques d'`Outpost`

- fonder la base avant d'avoir la force militaire minimale pour encaisser la première vraie pression
- choisir un site "riche" mais politiquement ou biologiquement ingérable
- négliger les batteries en base éolienne
- sous-estimer la faiblesse d'une `Makeshift Gate`
- ne pas tester les murs fermés contre le pathfinding
- ne pas séparer production, stockage intermédiaire et stockage final
- laisser des travailleurs fragiles en première ligne près de la porte
- mélanger nourriture, alcool et carburant sur les mêmes cultures sans calcul de débit
- créer des listes de `Jobs` trop longues ou mal ordonnées
- croire qu'une base est autonome alors qu'elle dépend encore d'achats constants de nourriture ou de composants

### Synthèse stratégique

- une bonne base de `Kenshi` est d'abord un problème de site, ensuite un problème de murs, et seulement ensuite un problème de rendement
- `Prospecting` décide presque tout : eau, vent, cultures, minerais
- les murs ne valent que si l'enceinte est réellement étanche et si la porte tient
- l'énergie éolienne est forte, mais les batteries sont obligatoires pour la stabilité
- l'eau et l'agriculture lient directement le biome à la taille soutenable de l'escouade
- `Jobs` est la vraie mécanique d'automatisation ; les bâtiments seuls ne suffisent pas
- les événements politiques de région font partie du coût réel d'un outpost

### Résumé opérationnel de la Partie 12

| Point clé | À retenir |
|---|---|
| Fondation d'outpost | hors ville, avec `Building Materials` et placement valide |
| Code couleur placement | vert valide, rouge invalide, bleu trop proche / intérieur |
| Départ sans recherche | abri limité à `Small Shack` |
| `Makeshift Wall` | `1 Building Materials`, pas de circulation |
| `Defensive Wall II+` | circulation et positions de tir |
| `Defensive Wall IV` | meilleur mur défensif vanilla, bonus tourelles `+20%` |
| `Makeshift Gate` | seulement `15` de `Door Condition` |
| `Wind Generator` | puissant mais dépendant du vent |
| `Small Wind Generator` | plus constant, max `25`, presque toujours actif |
| Batteries | indispensables en base éolienne, construites déchargées |
| `Well -> III` | `75%`, `100%`, `125%` d'efficacité |
| `Farming` | affecte vitesse et rendement de récolte |
| `Hydroponics` | supprime dépendance environnement/fertilité |
| `Jobs` | exécutés du haut vers le bas, priorité dynamique |
| Pressions de faction | `Tax Collector`, `Prayer Day`, `Tribute Round`, extorsions, raids |

## Partie 13 - Monde, régions et exploration

Explorer dans `Kenshi` ne consiste pas seulement à "voir la carte". Le monde est structuré par :

- des `Zones` avec leur propre environnement
- des dangers météo
- des gradients de puissance ennemie
- des points d'appui sûrs ou semi-sûrs
- des ruines anciennes qui concentrent la meilleure recherche

Une bonne exploration est donc un problème de **route**, de **fenêtre météo**, de **niveau d'escouade** et de **capacité de repli**.

### 13.1. Carte globale et découpage des régions

Le wiki rappelle que le monde de `Kenshi` est composé de nombreuses `Zones`, et que ces zones ne sont pas décoratives :

- elles déterminent les types de sol
- elles influencent les ressources
- elles influencent les saisons et la météo
- elles changent directement la viabilité d'un `Outpost`

Autre point essentiel :

- les `World States` peuvent modifier le contrôle de certaines villes et faire apparaître ou disparaître certains pôles de pouvoir

Le monde doit donc être lu comme une carte **politique**, **climatique** et **logistique**, pas seulement topographique.

### 13.2. Types de biomes

Le sommaire de ce guide regroupe utilement les grandes familles de terrains en :

- désert
- marais
- plaines / vallées fertiles
- zones acides
- zones toxiques
- zones de ruines

#### Déserts

Tendances générales :

- `Dust Storms`
- faiblesse de certaines cultures
- longues lignes de vue
- circulation d'escouades légères et de bandits

Exemples récurrents :

- `Border Zone`
- `Stenn Desert`
- `The Great Desert`
- `Skinner's Roam`

#### Marais

Tendances générales :

- eau et cultures spécifiques utiles
- lecture de terrain moins lisible
- forte présence de faune ou de menaces organiques

Exemple majeur :

- `The Swamp`

#### Vallées / zones fertiles

Tendances générales :

- meilleures perspectives agricoles
- parfois zones politiquement contraignantes

Exemple classique :

- `Okran's Pride`

#### Zones acides et toxiques

Tendances générales :

- exploration très dépendante de la race et de l'équipement
- excellents pôles technologiques ou marchands en contrepartie

Exemples :

- `Deadlands`
- `The Black Desert`
- `Iron Valleys`
- `Howler Maze`

#### Zones de ruines

Tendances générales :

- très haute densité en artefacts
- ennemis mécaniques ou biologiques spécifiques
- récompenses disproportionnées par rapport au simple commerce local

### 13.3. Dangers environnementaux par région

Le wiki distingue quatre grands `Weather Effects` nuisibles.

#### `Acid Rain`

Effets confirmés :

- dégâts `stun` sur les parties organiques non protégées
- bâtiments et tentes protègent
- les `Skeletons`, les `Hivers` et les animaux sont immunisés

Point très important :

- dans `Deadlands`, `Iron Valleys` et `Black Desert`, il ne suffit pas d'avoir une protection pluie acide ; le sol acide peut brûler les jambes si les pieds ne sont pas protégés

Zones documentées :

- `Deadlands`
- `Iron Valleys`
- `The Iron Trail`
- `Howler Maze`
- `Burning Forest` (en saison)
- `Northern Coast`
- `Leviathan Coast`
- `Stormgap Coast`
- `Forbidden Isle`
- `The Pits`
- et plusieurs autres zones polluées

#### `Burning`

Effets confirmés :

- dégâts `cutting`
- phénomène propre à `Venge`
- rayons mobiles, très dangereux pour les organiques
- `Skeletons` et animaux immunisés

Conséquence pratique :

- `Venge` n'est pas une simple zone "difficile", c'est une zone à traverser avec plan de timing ou immunité

#### `Dust Storms`

Effets confirmés à protection nulle :

- jusqu'à `-10 Melee Attack`
- jusqu'à `-10 Martial Arts`
- `Perception` et `Precision Shooting` réduits jusqu'à `33.5%`

Avantage tactique :

- les `Dust Storms` réduisent aussi la vision et l'écoute ; ce sont d'excellentes fenêtres pour la furtivité

Zones citées :

- `Border Zone`
- `The Great Desert`
- `Stenn Desert`
- `Skinner's Roam`
- `The Hook`
- `Shun`
- `Purple Sands`

#### `Gas`

Effets confirmés :

- dégâts `stun` surtout sur le `Chest`

Zones citées :

- `Ashlands`
- `The Black Desert`

Point pratique :

- les bâtiments immunisent à tous les effets météo
- être au dernier étage immunise aussi au `Gas` et au `Burning`

### 13.4. Circulation sûre en début de partie

Le monde de `Kenshi` n'est pas équilibré pour une exploration linéaire. Il faut des couloirs de circulation raisonnables.

#### Nœuds sûrs ou semi-sûrs souvent utiles

| Lieu | Intérêt pratique |
|---|---|
| `The Hub` | départ classique, bar polyvalent, accès à ruines proches |
| `Squin` | ville shek avec ressources proches et plusieurs boutiques utiles |
| `Stack` | bonne zone d'entraînement modéré, proche de `The Hub` et `Vain` |
| `Waystation` (`Border Zone`) | repos, vente de loot, atelier robotique, mercenaires |
| `World's End` | haut lieu sûr avec accès à savoir et commerce |

Le wiki décrit la `Waystation` du `Border Zone` comme :

- très bonne halte après harcèlement de `Dust Bandits` ou `Starving Bandits`
- bon point de vente pour le loot des ruines proches
- seule `Waystation` avec `Robotics Workshop`

#### Règles de trajet débutant

- relier chaque sortie à un bar ou une ville de repli
- éviter les zones dont la météo tue plus vite que l'ennemi
- ne jamais considérer une ville "proche" comme proche si la route traverse `Fogmen`, `Beak Things` ou acide

### 13.5. Ruines, laboratoires, ateliers, `Ancient Labs`, tours et dômes

Les ruines sont le vrai moteur de la recherche avancée.

#### `Ancient Labs`

Le wiki décrit les `Ancient Labs` comme des ruines technologiques gardées par :

- `Broken Skeletons`
- `Security Spiders`
- `Iron Spiders`

Loot notable documenté :

- `Generator Core`
- `CPU Unit`
- `Ancient Science Book`
- `AI Core`

Le wiki indique qu'il existe quatorze `Ancient Labs` dans le monde.

#### `Ancient Tech Lab`

Point capital :

- les `Ancient Tech Labs` garantissent au moins un `AI Core`
- ce sont donc les sources les plus fiables de `AI Cores`

Loot possible documenté :

- `Engineering Research`
- `Ancient Science Book`
- `AI Core`
- composants robotiques
- `Generator Core`
- `Power Core`

#### `Lost Libraries`

Le wiki les décrit comme :

- dépôts de savoir ancien
- bons sites pour `Ancient Science Book`
- souvent capables de révéler d'autres lieux via des cartes
- parfois gardées par de gros groupes de `Blood Spiders`

#### `Workshop Complex`

Site stratégique majeur :

- situé dans `The Grid`
- l'un des meilleurs lieux fiables pour `Engineering Research`
- `4-9` `Engineering Research`
- `4-9` `Ancient Science Books`
- serrures de conteneurs de niveau `25` à `75`

### 13.6. `Lockpicking`, loot rare et sécurité robotique

L'exploration de ruines ne dépend pas seulement du combat. Elle dépend aussi de :

- `Lockpicking`
- capacité à porter des `Tools`
- vitesse de loot
- capacité à extraire une escouade blessée

#### Pourquoi `Lockpicking` compte autant

- plusieurs sites anciens ont des conteneurs verrouillés
- certains ateliers demandent un vrai niveau de crochetage pour transformer une ruine visible en ruine rentable

Exemple documenté :

- `Workshop Complex` : conteneurs `25-75`

#### Sécurité robotique

Les grands sites anciens sont régulièrement défendus par :

- `Security Spiders`
- `Iron Spiders`
- `Broken Skeletons`

Conséquence :

- un personnage très bon en `Stealth` / `Lockpicking` peut parfois rendre un site exploitable bien avant qu'une escouade ne soit assez forte pour le nettoyer frontalement

### 13.7. Cartographie pratique

Les `Maps` sont de vrais multiplicateurs d'exploration.

Le wiki précise :

- elles révèlent des lieux inconnus sur la carte
- elles disparaissent après usage
- on ne peut pas les utiliser si tous les lieux qu'elles révèlent sont déjà connus

#### Cartes achetables utiles

- `Map of the Border Zone`
- `Map of the Shek Kingdom`
- `Map of the Swamps`
- `Map of the United Cities`
- `Map to Mongrel`
- `Map to World's End`
- `Tech Hunters Library Map`
- `Tech Hunters Map`

#### Cartes de loot ancien

- `Engineers Map` : ateliers (`Workshop Complex`, etc.)
- `Old Treasure Map` : sites anciens variés, `Scraphouse`, labos, dômes
- `Secret Holy Nation Documents` : `Narko's Trap`
- `Map of the Ashlands`
- `Ancient Military Documents`

Conclusion :

- dans `Kenshi`, la carte est aussi un objet de progression

### 13.8. Exploration longue distance

Une expédition longue distance exige plus qu'un bon niveau de combat.

#### À préparer

- vivres
- kits de soin / réparation
- sacs ou bêtes de somme
- vitesse suffisante pour la retraite
- gestion des blessés
- fenêtre météo compatible

#### Règle fondamentale

Une expédition réussie n'est pas celle qui gagne le combat final. C'est celle qui :

- atteint le site
- prend le loot
- ressort avec le loot
- revient à un marché ou à une base

#### Bases de repli utiles

- `Bars`
- `Waystations`
- grandes villes `Tech Hunters`

Le wiki rappelle que les `Bars` concentrent :

- nourriture
- alcool
- recrutement
- parfois mercenaires et receleurs

### 13.9. Zones de progression recommandées par puissance d'escouade

Cette grille ne remplace pas le jugement tactique, mais elle donne une lecture saine du monde.

#### Début faible

Zones / nœuds utiles :

- `The Hub`
- `Squin`
- `Stack`
- `Border Zone`
- `Waystation` du `Border Zone`

Pourquoi :

- présence de villes-relais
- ennemis relativement gérables
- retrait rapide possible

#### Début-milieu

Zones / nœuds utiles :

- `Vain` en lisière prudente
- `The Swamp` avec vraie prudence
- `World's End`
- `Flats Lagoon`
- `Black Scratch`

Pourquoi :

- meilleur commerce
- meilleurs plans / livres / recrutement
- plus d'options de route

#### Milieu

Sites à haute valeur :

- `Lost Libraries`
- `Workshop Complex`
- certains `Ancient Labs`
- `Mongrel` si l'escouade sait survivre au trajet

#### Milieu-fin

Sites à forte techno ou forte météo :

- `Deadlands`
- `Black Desert City`
- `Scraphouse`
- `Venge`
- `Shun`
- `The Iron Trail`

#### Fin de partie

- `Ashlands`
- grands labos à `AI Cores`
- dômes et sites à très haute pression mécanique / environnementale

### 13.10. Recrutement en voyage

Le recrutement mobile est une mécanique d'exploration à part entière.

#### `Bars`

Le wiki est clair :

- les bars sont l'endroit idéal pour recruter
- on y trouve `Generic Recruits`, parfois `Unique Recruits`, parfois mercenaires

#### `Generic Recruits`

Le wiki distingue plusieurs familles :

- `Beginner`
- `Adventurer`
- `Fighter`
- spécialistes (`Cook`, `Engineer`, `Farmer`, `Gunner`, `Medic`)

Point critique :

- les recrues de bar **ne respawn pas** au fil du temps
- si un bar a été vidé, il ne se remplira pas sans `Import`

#### `Unique Recruits`

Le wiki rappelle :

- ils n'apparaissent qu'une seule fois par partie, sauf `Import`
- beaucoup sont liés à des bars, villes ou événements précis

Exemples marquants :

- `Beep` à `Mongrel`
- `Burn` à `Burn's Tower`
- `Sadneil` à `Black Desert City`
- `Ruka`, `Kang`, `Rane the Giant` côté shek
- `Green Finger`, `Jewel`, `Soman` pour des rôles utilitaires

#### Prisonniers et recrues libres

Le wiki sur `Generic Recruits` rappelle aussi une famille de recrues gratuites ou conditionnelles :

- `Slave Escapee`
- `Escaped Slave`
- `Lost Drone`
- autres cas liés à la libération ou à la fuite

Conséquence :

- l'exploration peut recruter par dialogue, par sauvetage ou par évasion

### 13.11. Sites stratégiques pour la recherche avancée

Quelques nœuds structurent particulièrement la progression techno du monde.

#### `Black Scratch`

Pourquoi important :

- présence de la `Great Library`
- plus grande collection de `Blueprints` et `Lore Books` du monde selon le wiki

#### `World's End`

Pourquoi important :

- haut lieu des `Machinists`
- objets de lore en quantité
- ville de montagne sûre relativement utile comme pivot d'exploration nord

#### `Scraphouse`

Pourquoi important :

- boutique de milieu / fin de partie
- `13 Ancient Science Books`
- `3 Engineering Research`
- `3 AI Cores`
- armes et plans rares

Mais :

- située en `Deadlands`
- environnement acide
- forte garde mécanique

#### `Workshop Complex`

Pourquoi important :

- source fiable de `Engineering Research`
- site d'expédition idéal quand on veut accélérer la progression d'infrastructure

#### `Ancient Tech Labs`

Pourquoi importants :

- meilleure source fiable de `AI Cores`
- cœur réel des percées techno tardives

### Synthèse stratégique

- le monde de `Kenshi` doit se lire en couches : biomes, météo, factions, routes, relais, ruines
- les `Weather Effects` sont aussi importants que les ennemis pour définir une zone "accessible"
- les `Bars`, `Waystations` et grandes villes `Tech Hunters` structurent les trajets sûrs
- les cartes (`Maps`) réduisent énormément le coût d'exploration en révélant des cibles de grande valeur
- les `Ancient Labs`, `Ancient Tech Labs`, `Lost Libraries` et `Workshop Complex` sont les vrais piliers de la recherche avancée
- l'exploration rentable n'est pas l'exploration la plus loin possible, mais l'exploration dont la route de retour existe encore

### Résumé opérationnel de la Partie 13

| Point clé | À retenir |
|---|---|
| `Zones` | influencent sol, ressources, saisons et météo |
| `Acid Rain` | `Hivers`, `Skeletons` et animaux immunisés |
| `Burning` | propre à `Venge`, dégâts `cutting` très dangereux |
| `Dust Storms` | jusqu'à `-10 Melee Attack`, `-10 Martial Arts`, `-33.5%` perception/tir |
| `Gas` | surtout `Ashlands` et `Black Desert` |
| `Ancient Tech Lab` | garantit au moins `1 AI Core` |
| `Ancient Labs` | `AI Core`, `Ancient Science Book`, composants, sentinelles robotiques |
| `Workshop Complex` | `4-9 Engineering Research` et `4-9 Ancient Science Books` |
| `Lost Library` | bonne source d'`Ancient Science Books` et de cartes |
| `Bars` | nourriture, recrutement, mercenaires, parfois receleurs |
| `Waystation` (`Border Zone`) | excellent relais début de partie, repos, vente, robotique |
| `Generic Recruits` de bar | ne respawn pas sans `Import` |
| `Unique Recruits` | une seule apparition par partie sauf `Import` |
| `Maps` | révèlent des lieux et servent de vraie progression d'exploration |

## Partie 14 - Factions et diplomatie

Dans `Kenshi`, la diplomatie n'est pas un menu abstrait. Elle se manifeste par :

- qui vous attaque ou vous tolère
- qui vous laisse commercer
- qui taxe votre base
- qui recherche vos criminels
- qui soigne ou protège vos personnages
- quelles villes changent de mains quand vous abattez certains dirigeants

La politique du monde est donc une mécanique de gameplay au même titre que le combat ou l'économie.

### 14.1. Fonctionnement de la réputation (`Relations`)

Le wiki rappelle que les factions de `Kenshi` ont des opinions spéciales les unes envers les autres, et que le joueur peut modifier sa relation avec beaucoup d'entre elles.

#### Principes de base

- attaquer une faction vous rend ennemi de cette faction pour un temps ou durablement
- certaines factions peuvent être "réparées" diplomatiquement, d'autres beaucoup moins
- les relations ne sont pas qu'un curseur moral : elles conditionnent l'accès aux villes, aux services, aux raids reçus et aux alliances

#### Seuils pratiques

Le guide wiki sur les relations, repris par les résultats de recherche Kenshi Wiki, donne deux seuils utiles :

- autour de `-30`, une faction devient effectivement hostile
- à `+50`, une faction devient alliée

Même si tous les comportements ne se résument pas à ces deux nombres, ils restent les repères les plus utiles.

#### Moyens attestés d'améliorer ou dégrader

Les sources wiki utilisées dans cette partie documentent notamment :

- remise de primes
- dialogues d'alliance
- paiement à certains diplomates
- actions contre des chefs de faction
- capture / emprisonnement / mort de personnages clés
- alignement officiel avec des factions ennemies

### 14.2. Alliés, neutres, hostiles, hostilité conditionnelle

Toutes les hostilités de `Kenshi` ne sont pas identiques.

#### Hostilité absolue

Certaines factions sont hostiles quasiment par nature :

- `Cannibals`
- `Berserkers`
- `Swamp Ninjas`
- plusieurs factions bandites

#### Hostilité politique

D'autres hostilités viennent des alignements :

- `Holy Nation` contre `Flotsam Ninjas`, `Shek Kingdom`, `United Cities`
- `United Cities` contre `Anti-Slavers`, `Reavers`, `Skin Bandits`, etc.
- `Shek Kingdom` contre `Holy Nation`

#### Hostilité conditionnelle

Certains cas sont plus subtils :

- la `Holy Nation` n'est pas diplomatiquement hostile à la faction `Western Hive`, mais ses patrouilles attaquent les Hivers individuellement
- les `Skin Bandits` peuvent ne pas être hostiles envers certains joueurs `Skeleton`, `Shek` ou `Hiver` en ville
- des factions tolèrent le joueur jusqu'à une faute locale : vol, intrusion, port d'un uniforme, contrebande, alliance ennemie

Conclusion :

- il faut distinguer **relation de faction**, **réaction de garde** et **réaction raciale / situationnelle**

### 14.3. Factions majeures

#### `The Holy Nation`

Le wiki la décrit comme :

- un État théocratique humain
- xénophobe
- hostile à la technologie
- meurtrier envers `Skeletons` et porteurs de membres robotiques

Relations majeures attestées :

- `Flotsam Ninjas` `-100`
- `Shek Kingdom` `-100`
- `United Cities` `-100`

Caractéristiques diplomatiques clés :

- peut aider certains hommes humains
- impose `Prayer Day` sur les outposts en territoire saint
- punit femmes seules, non-humains et squelettes
- plusieurs objets technologiques et idéologiques y sont illégaux

Points de bascule majeurs :

- `Holy Lord Phoenix`
- `High Inquisitor Seta`
- `High Inquisitor Valtena`

#### `United Cities`

Le wiki la décrit comme :

- une société esclavagiste féodale
- dominée par la richesse
- appuyée par le `Traders Guild` et les `Slave Traders`

Relations majeures attestées :

- `Slave Traders` `+100`
- `Traders Guild` `+100`
- `The Holy Nation` `-100`
- `Anti-Slavers` `-100`

Caractéristiques diplomatiques clés :

- police et samouraïs
- fiscalité d'outpost
- esclavage structurel
- drogues et chanvre interdits

Modes d'alliance attestés :

- dons massifs en `Cats`
- paiement réduit si vous contrôlez un outpost important
- livraison de `Tinfist`

Perks d'alliance attestés :

- plus de pots-de-vin demandés
- nobles qui cessent la chasse sportive contre vous
- installation sans taxe sur terres UC
- patrouilles qui vous soignent et vous aident

#### `Shek Kingdom`

Le wiki la décrit comme :

- société guerrière shek
- marquée par la guerre contre la `Holy Nation`
- partagée entre la ligne réaliste d'`Esata` et des tendances plus extrémistes

Relations majeures attestées :

- `Holy Nation` `-100`
- trêve avec `United Cities`

Caractéristiques diplomatiques clés :

- culte de la valeur martiale
- `Tribute Round` sur vos stocks alimentaires en territoire shek
- ouverture commerciale relative malgré le militarisme
- `Hashish` y est illégal

Modes d'alliance attestés :

- remettre `Bugmaster`
- remettre ou tuer `Holy Lord Phoenix`
- monter les `Relations` à `50`

#### `Western Hive`

Le wiki la décrit comme :

- réseau de villages hivers de `Vain`
- excellent pôle commercial pour début de partie non-humain
- vendeurs de prothèses bon marché

Caractéristiques diplomatiques clés :

- très utile pour commercer sans subir la xénophobie de la `Holy Nation`
- si `The Queen` est tuée ou capturée, les villages peuvent devenir des `Deadhive Overrun`

#### `Machinists`

Le wiki les décrit comme :

- savants basés à `World's End`
- producteurs de `Books`
- alliés étroits des `Tech Hunters`

Point diplomatique simple :

- relation spéciale `+100` avec `Tech Hunters`

#### `Tech Hunters`

Le wiki les décrit comme :

- aventuriers, mercenaires et marchands de ruines
- pilier logistique de l'exploration

Relations spéciales attestées :

- `Machinists` `+100`
- `Mongrel` `+100`
- `Cannibal Hunters` `+100`
- `Anti-Slavers` `+15`

Ils sont diplomatiquement très utiles parce qu'ils offrent :

- villes-refuges
- `Waystations`
- commerce avancé
- relative neutralité pratique

### 14.4. Factions mineures importantes

#### `Dust Bandits`

- faction hostile du `Border Zone`
- pratique l'extorsion
- peut exiger paiement pour passage ou pour votre outpost
- la capture ou mort du `Dust King` nuit sévèrement aux relations avec eux

#### `Black Dragon Ninjas`

- faction de racket
- attaque les outposts dans le rayon de la `Tower Of Ninjas` si `Dimak` est vivant
- `Buzan` et `Dimak` ont des primes exploitables diplomatiquement côté `Holy Nation`

#### `Cannibals`

- hostiles d'emblée au joueur
- capturent les organiques pour les manger
- importante faction régionale du nord-ouest
- peuvent apparaître dans des `Town Overrides` sous certains `World States`

#### `Flotsam Ninjas`

- ennemies naturelles de la `Holy Nation`
- possibilité de choix explicite entre elles et la `Holy Nation`
- parler à `Moll` peut donner un basculement de `+/-75`
- remettre `Moll` à la `Holy Nation` : énorme choc diplomatique

#### `Anti-Slavers`

- faction de `Tinfist`
- ennemie de `United Cities`, `Slave Traders`, `Traders Guild`
- dialogue d'alliance avec `Grey` : `+75 Anti-Slavers`
- ce choix donne aussi `-30` à `United Cities`, `Slave Traders` et `Traders Guild`

#### `Slave Traders`

- alliés structurels de l'Empire
- vous pouvez gagner des relations en achetant des esclaves
- `+1` relation par achat selon la page wiki
- interdisent aussi `Bloodrum`, `Hashish`, `Hemp`

#### `Reavers`

- bandits-esclavagistes du sud-est
- ennemis des `United Cities`
- ennemis des autres puissances du sud-est (`Crab Raiders`, `Skin Bandits`, `Skeleton Bandits`)
- leurs raids de base cessent si `Valamon` est tué ou capturé

#### `Skin Bandits`

- faction de squelettes menée par `Savant`
- hostile à la plupart des humains pour les transformer en "peau"
- peuvent s'allier avec un joueur `Skeleton`
- alliance avec eux entraîne `-75` envers `Skeleton Bandits`, `Reavers`, `Crab Raiders`

#### `Crab Raiders`

- faction régionale du sud-est
- hostiles aux `United Cities`, `Reavers`, `Skeleton Bandits`
- peuvent devenir alliés via le `Crab Tournament`
- gagner ce tournoi donne `+200` relation, selon le wiki

### 14.5. Lois, territoire et comportements des gardes

Le territoire d'une faction change :

- la loi locale
- les objets illégaux
- la réaction aux races
- la réponse aux crimes
- les visites d'outpost

#### Exemples attestés

- `Holy Nation` : technologie avancée, `Hashish`, certains livres et artefacts sont problématiques ou illégaux
- `United Cities` : `Hashish`, `Hemp`, `Bloodrum` et installations liées au chanvre sont interdits
- `Shek Kingdom` : `Hashish` illégal et gardes fouillant pour la contrebande

#### Garde et ordre public

- les gardes ne représentent pas uniquement la sécurité urbaine ; ils représentent la doctrine politique locale
- dans certains territoires, être de la mauvaise race ou porter les mauvais membres est déjà un incident

### 14.6. Taxes, tributs, dîmes et pression politique sur un `Outpost`

Les grandes factions projettent leur autorité sur vos bases.

#### `United Cities`

Le `Tax Collector` documente :

- demande standard de `3,000 Cats`
- possible hausse à `4,500 Cats`
- `6,000 Cats` après contentieux

#### `Holy Nation`

Le `Prayer Day` documente :

- visite religieuse régulière
- nécessité pratique d'un homme humain avec `The Holy Flame`
- risque d'assaut si l'interaction se passe mal

#### `Shek Kingdom`

Le `Tribute Round` documente :

- prise de nourriture dans les stocks
- environ `10` items de nourriture par Shek si vous acceptez

#### Factions d'extorsion

- `Dust Bandits`
- `Black Dragon Ninjas`
- `Hounds` dans certains contextes

Conclusion :

- la diplomatie d'outpost n'est jamais séparée de la géographie

### 14.7. Effets des actions du joueur sur les relations

#### Soins

Le wiki ne fournit pas, dans les pages principales consultées ici, une formule simple et universelle de gain de `Relations` par soin. Je n'affirme donc pas de valeur chiffrée générale.

Ce qui est sûr :

- certains dialogues et comportements réagissent au soin
- mais les variations diplomatiques importantes et bien documentées passent surtout par les primes, les alliances, les dialogues et les chefs capturés / tués

#### Agression / capture / meurtre

Effet global certain :

- frapper une faction dégrade la relation
- blesser, tuer ou emprisonner des personnages majeurs peut provoquer des chutes massives ou des `World States`

Exemples documentés :

- toucher `Esata` ou `Seto` nuit fortement aux relations shek
- tuer / emprisonner `Bo`, `Grey`, `Jaegar`, `Tinfist` ruine les relations `Anti-Slavers`
- nuire à `Crab Queen` abîme fortement la relation `Crab Raiders`

#### Vol

- être pris en train de voler dégrade les rapports avec les factions qui vous surveillent
- plusieurs pages de faction mentionnent explicitement la réaction au vol, notamment `Tech Hunters`

#### Remise de prime

Le wiki est très clair :

- remettre une prime via dialogue donne généralement `+2` avec la faction réceptrice
- `Holy Nation` peut donner `+5` si vous refusez le paiement

Cas spéciaux documentés :

- `Moll` : `+80 Holy Nation`, `-75 Flotsam Ninjas`
- `Holy Lord Phoenix` remis aux Shek : forte hausse shek et énorme chute `Holy Nation`
- `Tinfist` livré à `United Cities` : forte hausse UC et forte chute `Anti-Slavers`

#### Dialogue et alignement officiel

Exemples attestés :

- choix `Moll` / `Holy Nation` : `+/-75`
- alliance `Anti-Slavers` via `Grey` : `+75 Anti-Slavers`, `-30` à plusieurs factions esclavagistes
- achats d'esclaves : `+1` par achat avec `Slave Traders`

### 14.8. Prisonniers de valeur et leaders de faction

Les prisonniers importants sont des leviers géopolitiques.

#### Pourquoi ils comptent autant

- ils changent les `Relations`
- ils changent les `World States`
- ils peuvent déclencher ou stopper des raids
- ils peuvent faire tomber des villes

#### Exemples majeurs

- `Holy Lord Phoenix`
- `High Inquisitor Seta`
- `High Inquisitor Valtena`
- `Emperor Tengu`
- les nobles UC
- `Esata`
- `Bayan`
- `Tinfist`
- `Longen`
- `Valamon`
- `Savant`
- `Crab Queen`
- `Moll`

Règle stratégique :

- capturer un chef, ce n'est pas juste gagner un combat ; c'est redessiner la carte

### 14.9. `World States`

Le wiki définit les `World States` comme le système qui donne des conséquences durables aux actions du joueur sur le monde.

#### Ce qu'ils affectent principalement

- `Town Overrides`
- taux de spawns itinérants / `Homeless Spawns`
- contrôle territorial

#### Déclencheurs principaux

- tuer un chef
- emprisonner / kidnapper un chef
- parfois enchaîner plusieurs chefs d'une même puissance

Le wiki insiste sur un point capital :

- tuer un petit chef avant le chef principal d'une grande puissance peut provoquer des représailles de plus en plus fortes sans dissoudre immédiatement cette puissance

### 14.10. Chute de factions et recomposition régionale

#### `Holy Nation`

Le wiki documente qu'en neutralisant `Seta`, `Valtena` et le `Phoenix`, on peut provoquer l'effondrement de la `Holy Nation`.

Effets possibles :

- `Stack` passe aux Shek
- `Bad Teeth` peut suivre
- `Blister Hill` peut tomber aux `Flotsam Ninjas`
- `Rebirth` peut tomber aux `Flotsam Ninjas`
- certaines bases tombent aux `Fogmen`
- disparition des patrouilles HN normales, remplacées par `Strayed Paladins`

#### `United Cities`

Le système est plus distribué :

- `Emperor Tengu`
- les nobles
- `Longen`
- les maîtres esclavagistes

La désintégration de l'Empire est donc plus fractale que celle de la `Holy Nation`.

#### `Shek Kingdom`

Le wiki note qu'après la mort d'`Esata`, `Mukai the Mountain` prend le contrôle.

#### `Western Hive`

- mort ou capture de `The Queen`
- villages convertis en `Deadhive Overrun`

#### Sud-est

Le wiki décrit une zone de rivalité dynamique entre :

- `Crab Raiders`
- `Reavers`
- `Skeleton Bandits`
- `Skin Bandits`
- `Southern Hive`

Ici, la chute d'un chef provoque souvent des remplacements de bases par une faction rivale plutôt qu'un simple vide.

### 14.11. `Town Overrides`

Les `Town Overrides` sont les remplacements de lieux dus aux `World States`.

Règles attestées :

- si plusieurs overrides sont possibles, celui avec le plus de `World States` prend priorité
- en cas d'égalité, l'ordre de la liste d'override décide
- les bâtiments achetés par le joueur ne sont pas perdus à cause d'un `Town Override`

Zones majeures concernées :

- l'Empire (`Heft`, `Heng`, `Sho-Battai`, `Stoat`, etc.)
- `Holy Nation` (`Stack`, `Blister Hill`, `Rebirth`, mines, bases)
- `Shek Kingdom` (`Admag`, `Squin`)
- sud-est (`Ark`, `Crab Town`, `Skinhouse`, `Reaver Camp`, etc.)
- `Swamp`

### 14.12. Réparer ou verrouiller une diplomatie : `Pacifiers`

Les `Pacifiers` sont des personnages capables de réparer certaines relations contre paiement.

#### Coût

Le wiki donne une fourchette :

- entre `15,000` et `100,000 Cats`

Ils peuvent nécessiter :

- plusieurs paiements si la situation est très dégradée

#### Limites

Ils refusent parfois de travailler si :

- vous êtes allié à l'ennemi principal de la faction
- vous avez tué / emprisonné des personnages trop importants

#### Exemples de restrictions

- `Holy Nation` : impossible si `Phoenix`, `Seta` ou `Valtena` sont tombés, ou si vous êtes allié `Flotsam`
- `United Cities` : impossible si `Tengu` ou `Eyegore` sont tombés, ou si vous êtes allié `Anti-Slavers`
- `Shek Kingdom` : impossible si `Esata`, `Bayan` ou `Seto` sont tombés

Conclusion :

- un `Pacifier` répare des fautes politiques réversibles, pas un monde déjà basculé

### 14.13. Diplomatie utile selon style de jeu

#### Marchand

Priorités :

- préserver l'accès aux grandes villes
- éviter de se fermer `United Cities`, `Tech Hunters`, `Western Hive`
- contrôler la contrebande plutôt que tout brûler politiquement

#### Criminel / voleur

Priorités :

- `Shinobi Thieves`
- villes-relais neutres ou tolérantes
- maintenir des portes de sortie si une grande faction devient hostile

#### Colon / bâtisseur

Priorités :

- choisir un biome et une puissance locale supportables
- comprendre dès le départ la taxe / prière / tribut de la zone
- éviter de déclencher des guerres de chef avant stabilisation de la base

#### Anti-esclavagiste

Priorités :

- accepter l'hostilité envers `United Cities`, `Slave Traders`, `Traders Guild`
- capitaliser sur `Anti-Slavers`, `Flotsam Ninjas`, parfois `Shek`
- utiliser les captures de chefs comme instrument politique central

### Synthèse stratégique

- les `Relations` de `Kenshi` sont des portes d'accès au monde : villes, soins, commerce, sécurité, raids, lois
- la vraie diplomatie ne se joue pas seulement sur un chiffre, mais sur les dirigeants encore vivants, les alliances officielles et le territoire où vous vous trouvez
- les grandes puissances (`Holy Nation`, `United Cities`, `Shek Kingdom`) structurent la carte, mais les factions mineures changent radicalement l'expérience régionale
- remettre des primes, choisir certains dialogues et capturer des chefs sont les outils diplomatiques les plus documentés et les plus puissants
- les `World States` et `Town Overrides` font de la politique une mécanique de transformation durable du monde
- un `Pacifier` peut réparer une hostilité ; il ne peut pas remonter le temps après la chute d'un régime

### Résumé opérationnel de la Partie 14

| Point clé | À retenir |
|---|---|
| Hostilité pratique | autour de `-30 Relations` |
| Alliance pratique | à `+50 Relations` |
| Prime remise par dialogue | généralement `+2` relation |
| `Holy Nation` sans paiement | souvent `+5` relation sur prime rendue |
| `Pacifiers` | `15,000` à `100,000 Cats`, avec fortes restrictions |
| `Holy Nation` | xénophobe, anti-tech, tue `Skeletons` et porteurs de prothèses |
| `United Cities` | esclavagiste, fiscal, alliée `Slave Traders` / `Traders Guild` |
| `Shek Kingdom` | martial, tribute alimentaire, alliance via `Bugmaster` / `Phoenix` |
| `Anti-Slavers` | alliance rapide possible, mais rupture avec le bloc esclavagiste |
| `Flotsam Ninjas` | choix de camp explicite contre la `Holy Nation` |
| `World States` | dépendent surtout de la mort / capture de chefs |
| `Town Overrides` | remplacent des villes sans détruire les bâtiments achetés du joueur |
| `Moll` remise à HN | `+80 Holy Nation`, `-75 Flotsam Ninjas` |
| `Crab Tournament` gagné | `+200 Crab Raiders` |

## Partie 15 - Faune, boss et rencontres spéciales

Le monde de `Kenshi` est peuplé de créatures qui ne sont ni de simples décorations ni de simples paquets d'XP. La faune influe directement sur :

- la survie en voyage
- la vitesse de progression d'une escouade
- l'économie du cuir, de la viande et des trophées
- la défense des bases
- la valeur réelle de certaines zones

À cela s'ajoutent les boss, uniques ou non, qui servent souvent de tests de puissance, de sources de primes, de trophées ou de déclencheurs de `World States`.

### 15.1. Bestiaire global de `Kenshi`

Le wiki `Fauna` distingue utilement :

- la faune agressive
- la faune passive
- la faune domestiquée / achetable

Les créatures n'ont pas toutes le même rôle ludique :

- certaines sont des prédateurs d'embuscade (`Blood Spider`)
- d'autres des poursuiteurs absolus (`Beak Thing`)
- d'autres des réserves mobiles de viande ou de portage (`Garru`, `Pack Bull`)
- d'autres encore sont des boss zoologiques à trophée (`Leviathan`, `Megacrab`, `Great White Gorillo`)

### 15.2. Créatures animales majeures

#### `Beak Thing`

Le wiki le décrit comme l'un des prédateurs les plus dangereux du jeu.

Caractéristiques majeures :

- mange les organiques encore vivants
- extrêmement rapide
- dégâts surtout tranchants / perçants
- excellentes récompenses de nid via `Beak Thing Eggs`

Statistiques de base :

| Stat | Valeur |
|---|---:|
| `Melee Attack` | `35` |
| `Melee Defence` | `35` |
| `Strength` | `35` |
| `Dexterity` | `35` |
| `Toughness` | `35` |

Vitesse documentée :

- adulte autour de `38.029 mph`
- elder jusqu'à `58.94495 mph`

Particularité fondamentale :

- l'`Athletics` n'affecte pas leur vitesse ; elle dépend de l'âge

Butin :

- `6 Animal Skin`
- `12 Foul Raw Meat`
- `5 Raw Meat`

Utilité stratégique :

- très dangereux à basse puissance
- très rentable via œufs, peau et viande
- excellente proie si l'escouade maîtrise tir / kite / polearms

#### `Bonedog`

Le wiki décrit les `Bonedogs` comme :

- canidés territoriaux de meute
- attirés par les cadavres
- capables de déchiqueter vite malgré des stats modestes

Statistiques de base :

| Stat | Valeur |
|---|---:|
| `Melee Attack` | `20` |
| `Melee Defence` | `20` |
| `Strength` | `20` |
| `Dexterity` | `20` |
| `Toughness` | `20` |

Vitesse :

- `8-21 mph`

Butin :

- `1 Animal Skin`
- `4 Animal Teeth`
- `3 Raw Meat`

Particularités utiles :

- compagnons achetables
- très rapides en attaque
- mangent quasiment tout
- utiles en défense rapprochée, mais plus fragiles qu'ils n'en ont l'air

#### `Garru`

Le wiki les décrit comme :

- herbivores passifs mais capables de devenir dangereux si agités
- très répandus
- excellentes bêtes de somme une fois domestiqués

Statistiques de base :

| Stat | Valeur |
|---|---:|
| `Melee Attack` | `30` |
| `Melee Defence` | `30` |
| `Strength` | `30` |
| `Dexterity` | `30` |
| `Toughness` | `30` |

Vitesse :

- `12.3035 - 30.53505 mph`

Butin :

- `3 Animal Skin`
- `10 Raw Meat`

Lecture pratique :

- à l'état sauvage, ils sont surtout un obstacle / réservoir de viande
- domestiqués, ils deviennent des pivots de logistique

#### `Bulls` et `Pack Bull`

Le `Pack Bull` n'est pas seulement un porteur :

- empile les `Trade Goods` jusqu'à `5`
- n'a pas de lanterne intégrée
- garde des cornes et un très gros potentiel de charge

Statistiques de base du `Pack Bull` :

| Stat | Valeur |
|---|---:|
| `Melee Attack` | `25` |
| `Melee Defence` | `25` |
| `Strength` | `25` |
| `Dexterity` | `25` |
| `Toughness` | `25` |

Vitesse :

- `8.948 - 30.53505 mph`

Butin :

- `2 Animal Horn`
- `4 Animal Skin`
- `10 Raw Meat`

Utilité :

- transport
- charge de mêlée
- bonne compatibilité avec des approches discrètes comparé à un `Garru Backpack`

#### `Goat`

Les `Goats` semblent modestes, mais le wiki insiste sur un point :

- ils sont plus dangereux en mêlée qu'un débutant ne l'imagine

Statistiques de base :

| Stat | Valeur |
|---|---:|
| `Melee Attack` | `10` |
| `Melee Defence` | `10` |
| `Strength` | `10` |
| `Dexterity` | `10` |
| `Toughness` | `10` |

Vitesse :

- `10-21 mph`

Butin :

- `2 Animal Skin`
- `7 Raw Meat`

Utilité :

- petit animal de base
- entretien faible
- scout / leurre / défense de début de base possible

#### `River Raptor`

Le wiki les décrit comme :

- passifs envers les vivants
- destructeurs de cultures
- omnivores charognards

Statistiques de base :

| Stat | Valeur |
|---|---:|
| `Melee Attack` | `10` |
| `Melee Defence` | `10` |
| `Strength` | `10` |
| `Dexterity` | `10` |
| `Toughness` | `10` |

Vitesse :

- `5-11 mph`

Butin :

- `1 Animal Skin`
- `4 Foul Raw Meat`

Importance :

- faible menace de combat
- forte nuisance économique si la base dépend de fermes exposées

#### `Blood Spider`

Le wiki les décrit comme de vraies "glass cannons".

Caractéristiques majeures :

- frappent très fort en groupe
- fragiles individuellement
- poursuivent même dans l'eau
- mangent les organiques vivants en drainant la faim

Statistiques de base :

| Stat | Valeur |
|---|---:|
| `Melee Attack` | `40` |
| `Melee Defence` | `40` |
| `Strength` | `27` |
| `Dexterity` | `40` |
| `Toughness` | `40` |

Vitesse :

- `7-14 mph`

Particularités biologiques :

- très peu de sang : `24-29`
- très faibles PV par partie : `15-31.5`

Butin :

- `2 Animal Teeth`

Conséquence pratique :

- si elles vous atteignent en masse, elles massacrent
- si vous gardez la distance ou si vous les saignez vite, elles tombent vite

#### `Skin Spider`

Le wiki les décrit comme :

- plus robustes que les `Blood Spiders`
- très fréquents autour de `Arach` et `Spider Plains`
- étroitement liés au `Bugmaster`

Statistiques de base :

| Stat | Valeur |
|---|---:|
| `Melee Attack` | `40` |
| `Melee Defence` | `40` |
| `Strength` | `40` |
| `Dexterity` | `40` |
| `Toughness` | `40` |

Vitesse :

- `7-14 mph`

Particularités :

- vident la faim au lieu de démembrer comme les `Beak Things`
- `Desert Sabre` leur inflige `+100%` dégâts
- `Polearms` restent très bons grâce aux bonus animaux

Butin :

- `2 Animal Claw`

#### `Leviathan`

Le wiki le décrit comme :

- la plus grande créature vivante de `Kenshi`
- très lente, mais extraordinairement endurante
- excellente cible d'entraînement au tir

Statistiques de base :

| Stat | Valeur |
|---|---:|
| `Melee Attack` | `50` |
| `Melee Defence` | `50` |
| `Strength` | `80` |
| `Dexterity` | `40` |
| `Toughness` | `50` |
| `Martial Arts` | `75` |

Vitesse :

- `4-9 mph`

PV majeurs :

- `Head` : `1000-4025`
- `Chest` / `Stomach` : `2000-8050`

Butin :

- `1 Leviathan Pearl` valant `12,000`

Lecture stratégique :

- cible lente mais immensément tanky
- rentable en trophée, souvent moins en temps pur
- excellente "cible-école" pour escouade de tir bien préparée

### 15.3. Prédateurs, herbivores, charognards et IA de meute

Le comportement importe autant que la feuille de stats.

#### Prédateurs qui consomment les vivants

- `Beak Things`
- `Blood Spiders`
- `Skin Spiders`

Danger :

- une simple mise au sol peut devenir une condamnation

#### Charognards ou omnivores nuisibles

- `River Raptors` sur les cultures
- `Bonedogs` sur les corps

#### Herbivores "non agressifs" mais pas inoffensifs

- `Garru`
- `Goats`
- `Bulls`

#### Meute / masse

Les menaces de `Kenshi` se divisent souvent en :

- **élite unique** très lente mais écrasante (`Leviathan`, certains boss)
- **groupe moyen** dangereux par densité (`Bonedogs`, `Blood Spiders`)
- **essaim de zone** (`Skin Spiders` à `Arach`, `Fogmen`, `Cannibals`)

### 15.4. Vitesse, dégâts, résistance et comportement

#### Les poursuiteurs les plus problématiques

- `Beak Thing` : quasi impossible à semer à bas niveau
- `Blood Spider` : faible vitesse brute mais poursuite amphibie
- `Great White Gorillo` : rapide et très agressif en espace clos

#### Les réservoirs de PV

- `Leviathan`
- `Megacrab`
- grands `Garru` / `Bulls` enragés

#### Les créatures qui punissent le plus l'erreur de placement

- `Beak Thing` : angle d'attaque large, consommation du blessé
- `Blood Spider` : groupes et poursuite dans l'eau
- `Skin Spider` : essaims massifs autour du `Bugmaster`
- `Security Spider` : intérieur de ruine, force élevée, focus de groupe

#### `Security Spider`

Même si ce sont des robots et non de la "faune", ils font partie des rencontres les plus structurantes des ruines.

Statistiques de base :

| Stat | Valeur |
|---|---:|
| `Melee Attack` | `60` |
| `Melee Defence` | `60` |
| `Strength` | `60` |
| `Dexterity` | `60` |
| `Toughness` | `60` |

Butin :

- `4 Electrical Components`
- `6 Iron Plates`
- `1 Skeleton Muscle`

Lecture pratique :

- ils ne mangent pas les personnages KO
- mais ils restent sur place et tabassent fort dans des espaces confinés

### 15.5. Faune utile

La faune n'est pas seulement hostile.

#### Portage

- `Pack Bull`
- `Garru` domestiqué / `Pack Beast`

#### Commerce

- `Beak Thing Egg`
- `Leviathan Pearl`
- `Fog Prince Head`
- `Gurgler Head`
- `Animal Skin`, `Animal Horn`, `Animal Teeth`, `Animal Claw`

#### Défense

- `Bonedog`
- `Pack Bull`
- parfois `Goat` comme écran léger / diversion

#### Nourriture

- `Garru`
- `Bulls`
- `Goats`
- `River Raptors`

Nuance importante :

- une créature rentable en viande n'est pas forcément rentable en risque

### 15.6. Ennemis humanoïdes spéciaux

Cette partie n'est pas un bestiaire complet des humanoïdes, mais certains groupes se comportent comme des "rencontres de biome".

#### Berserkers

- agressifs
- liés à l'écosystème shek dissident
- dangereux surtout par profil guerrier direct

#### Ninjas

- `Black Dragon Ninjas`, `Swamp Ninjas`, `Sand Ninjas`
- danger accru par mobilité, armes légères et parfois bases fortifiées

#### Cannibales

Le wiki confirme :

- hostiles immédiatement
- emportent les organiques inconscients vers camps et villages
- remplissent des cages puis les abattent pour les cuisiner
- n'affectent pas directement les `Skeletons` comme nourriture, mais restent hostiles

#### Robots anciens

- `Security Spiders`
- `Iron Spiders`
- `Broken Skeletons`

Ce sont les vrais "gardes de coffre" du jeu ancien.

### 15.7. Boss et personnages uniques

#### `Bugmaster`

Le wiki situe le `Bugmaster` à `Throne of the Bugmaster` au centre de `Arach`.

Autour de lui :

- `15` `Skin Spiders`
- `6-10` `Blood Spiders`

Intérêt majeur :

- rencontre de fin de milieu / fin de partie
- `Bugmaster's Map` révélant `Cat-Lon's Exile`
- utilité diplomatique énorme côté `Shek Kingdom`

#### `King Gurgler`

Le wiki le décrit comme :

- roi des `Fishmen`
- porteur d'un `Meitou Combat Cleaver`
- prime de `c.60,000`

Butin clé :

- `Gurgler Head` valeur `60,000`

Effet monde :

- sa mort / capture stoppe les patrouilles `Fishmen` dans plusieurs zones

#### `Great White Gorillo`

Le wiki le place dans le bâtiment verrouillé au centre de `Mourn`.

Traits majeurs :

- version XL unique du `Gorillo`
- déclencheur de "piège urbain" plus que de simple chasse
- apporte `Great White Claw` et `Great White Skin`

Particularité sociale :

- rapporter une `Great White Claw` au bar de `Mourn` déclenche une petite récompense festive

#### `Megacrab`

Le wiki le place à `Lost Town` dans `Howler Maze`.

Intérêt :

- boss animal unique
- trophée `Megacrab Ganglion`
- ne respawn pas

#### `Fog Prince`

Le wiki le décrit comme :

- leader des `Fogmen`
- prime de `c.6,000`
- souvent récupérable autour de `Mongrel`

Intérêt pratique :

- l'une des chasses à prime animales / semi-humanoïdes les plus accessibles si l'on sait exploiter les gardes de `Mongrel`

### 15.8. Récompenses, butin et risques associés

| Cible | Récompense | Risque principal |
|---|---|---|
| `Beak Thing` | peau, viande, œufs en nid | poursuite, consommation des blessés |
| `Leviathan` | `Leviathan Pearl` | durée du combat, énorme réserve de PV |
| `Fog Prince` | `Fog Prince Head` | noyade dans la masse `Fogmen` |
| `King Gurgler` | `Gurgler Head`, `Meitou` | île hostile, escorte fishmen |
| `Bugmaster` | carte + valeur politique | araignées de masse |
| `Great White Gorillo` | trophées | espace clos, crime si on ouvre la cage |
| `Megacrab` | `Megacrab Ganglion` | zone lointaine et boss tanky |

### 15.9. Zones de chasse et zones à éviter selon niveau

#### Début faible

À éviter :

- `Vain`
- `Gut`
- `Arach`
- `The Swamp` profond
- `Fog Islands`

Tolérable avec prudence :

- abords de `Okran's Pride` pour `River Raptors`
- quelques `Goats` / `Bonedogs` selon effectif

#### Début-milieu

Chasses exploitables :

- `River Raptors`
- `Bonedogs`
- `Goats`
- récupération opportuniste après combat PNJ vs faune

#### Milieu

Chasses ou nettoyages crédibles :

- `Beak Things` avec tir / polearms
- `Blood Spiders` si l'escouade sait gérer les paquets
- `Garru` ou `Bulls` pour viande / cuir

#### Fin / spécialisation

- `Leviathans`
- `Megacrab`
- `King Gurgler`
- `Bugmaster`
- ruines à `Security Spiders`

### 15.10. Capturer, neutraliser ou contourner un boss

#### Capturer

À privilégier quand :

- la cible a une prime vivante
- elle influence les `World States`
- vous visez un effet diplomatique

#### Neutraliser

À privilégier quand :

- le site lui-même est plus important que la personne
- il faut juste sécuriser une route ou une ville

#### Contourner

Souvent sous-estimé mais fondamental dans `Kenshi`.

Exemples attestés :

- `Beak Things` : briser ligne de vue puis repasser en `Stealth`
- `Bugmaster` : infiltration possible mais très risquée
- `Great White Gorillo` : ne pas ouvrir si on n'est pas prêt
- `Fog Prince` : laisser `Mongrel` faire le travail

### Synthèse stratégique

- la faune de `Kenshi` est autant un système économique qu'un système de danger
- les prédateurs les plus dangereux ne sont pas toujours ceux qui ont le plus de stats, mais ceux qui transforment un KO en mort certaine
- `Beak Things`, `Blood Spiders` et `Skin Spiders` punissent surtout les erreurs de route et de formation
- les bêtes de somme et compagnons animaux ont une vraie place tactique et logistique
- les boss uniques sont souvent plus importants pour leurs effets indirects (primes, trophées, `World States`, cartes) que pour leur simple loot brut

### Résumé opérationnel de la Partie 15

| Point clé | À retenir |
|---|---|
| `Beak Thing` | prédateur majeur, mange les blessés vivants, elders jusqu'à `58.94495 mph` |
| `Bonedog` | meute rapide, très bon compagnon de mêlée, mange tout |
| `Garru` | très bon porteur / réservoir de viande, passif mais dangereux si provoqué |
| `Pack Bull` | portage + charge de combat, empile `Trade Goods` jusqu'à `5` |
| `River Raptor` | faible au combat mais destructeur de cultures |
| `Blood Spider` | verre-canon de groupe, suit dans l'eau |
| `Skin Spider` | essaims massifs, excellent lien avec le `Bugmaster` |
| `Leviathan` | énorme sac de PV, meilleur trophée `Leviathan Pearl` (`12,000`) |
| `Security Spider` | robot de ruine à stats `60`, très structurant pour l'exploration |
| `Bugmaster` | boss de `Arach`, entouré de `15 Skin Spiders` + `6-10 Blood Spiders` |
| `King Gurgler` | prime `60,000`, `Meitou Combat Cleaver`, stoppe des patrouilles fishmen |
| `Fog Prince` | tête vendable à `6,000`, très rentable autour de `Mongrel` |
| `Great White Gorillo` | boss unique de `Mourn`, trophées spéciaux |
| `Megacrab` | boss unique de `Howler Maze`, `Megacrab Ganglion` |

## Partie 16 - Stratégies avancées

Cette partie ne présente pas de nouvelles mécaniques fondamentales ; elle transforme les mécaniques déjà documentées en doctrines de progression concrètes. L'objectif n'est donc pas de "jouer correctement", mais de :

- progresser plus vite
- réduire les risques irréversibles
- spécialiser l'escouade sans casser sa logistique
- choisir le bon moment pour basculer vers l'industrie, la guerre ou l'exploration profonde

### 16.1. Progression solo vs progression d'escouade

#### Progression solo

Le solo présente plusieurs avantages structurels :

- micro-gestion simple
- coût en nourriture faible
- montée rapide de certaines compétences de survie (`Athletics`, `Stealth`, `Thievery`)
- apprentissage plus lisible des zones et des routes

Mais il souffre de limites sévères :

- aucun secours si le personnage finit en `recovery coma`
- capacité de soin, de portage et de sauvetage limitée
- progression de recherche, d'industrie et de base très lente
- exposition maximale aux prédateurs qui mangent les blessés vivants

Le solo est donc excellent pour :

- démarrer pauvre
- faire du repérage
- faire du vol, de la contrebande et des trajets légers
- former un futur chef d'escouade très mobile

#### Progression d'escouade

L'escouade devient supérieure dès que le joueur vise :

- combats longs
- exploration de ruines
- artisanat spécialisé
- base stable
- captures de boss

Ses avantages réels :

- soins croisés
- portage des KO
- spécialisation des rôles
- multiplication des `Jobs`
- meilleure tolérance aux erreurs de route

Ses coûts réels :

- faim totale plus élevée
- logistique plus complexe
- vitesse de déplacement conditionnée par le plus lent
- friendly fire et chaos de mêlée plus fréquents

#### Doctrine recommandée

- **début** : solo ou duo très mobile
- **début-milieu** : petite escouade polyvalente
- **milieu et plus** : division claire entre combattants, soutien, logistique et spécialistes

### 16.2. Construire une escouade spécialisée

Une escouade forte de `Kenshi` n'est pas une pile de combattants identiques. Elle combine des rôles.

#### Frontline

Fonction :

- absorber l'initiative ennemie
- tenir les portes, les rues, les couloirs
- immobiliser la cible pour les tireurs

Priorités :

- `Melee Attack`
- `Melee Defence`
- `Toughness`
- `Strength` suffisante pour l'arme réelle

Équipement type :

- armure moyenne ou lourde
- arme sans malus indoor excessif si usage mixte
- pas de sac gênant en combat

#### Tireurs

Fonction :

- casser les cibles fortes avant le contact
- neutraliser les animaux dangereux
- nettoyer les ruines et portes à distance

Priorités :

- `Crossbows`
- `Precision Shooting`
- `Dexterity`
- bon placement plus que simple DPS brut

Règle d'or :

- un tireur médiocre au mauvais angle tue ses alliés ; un tireur moyen bien placé gagne déjà des combats

#### Voleurs / infiltrateurs

Priorités :

- `Stealth`
- `Thievery`
- `Lockpicking`
- `Assassination`

Rôle :

- financement
- reconnaissance
- ouverture de ruines, cages, coffres
- extraction de cibles

#### Porteurs

Fonction :

- transport du butin, des matériaux et de la nourriture
- maintien de la vitesse globale via répartition intelligente des charges

Formes possibles :

- humains / sheks très forts
- `Pack Bull`
- `Garru`

#### Médecins

Priorités :

- `Field Medic`
- vitesse de déplacement
- survie personnelle

Principe :

- un bon médecin n'est pas celui qui cogne le plus, mais celui qui reste debout à la fin

#### Ingénieurs

Priorités :

- `Engineer`
- `Labouring`
- parfois `Science`

Rôle :

- construction
- réparation de portes
- service des tourelles de base si besoin

### 16.3. Entraînement optimisé des statistiques sans mods

Le vrai entraînement optimisé dans `Kenshi` repose sur un arbitrage simple :

- **plus de sécurité** = moins d'XP
- **plus de malus contrôlés** = plus d'XP

Les règles les plus solides déjà documentées sont :

- le `Stronger Opponent Logic`
- les malus d'équipement
- l'`Encumbrance`
- la répétition d'actions à faible risque

#### Principes universels

- s'entraîner contre plus fort accélère la plupart des compétences de combat
- les armes rapides et faibles prolongent le combat et multiplient les coups portés
- les malus volontaires peuvent accélérer l'XP, à condition de garder une issue de secours
- le meilleur terrain d'entraînement est celui dont on peut encore revenir vivant

### 16.4. Monter `Strength`, `Toughness`, `Dexterity`, `Stealth` et `Martial Arts` efficacement

#### `Strength`

Le wiki confirme :

- capacité de charge = `15 + Strength`
- à `70% Encumbrance`, on atteint `25%` `Strength XP` maximal par déplacement
- porter un personnage ou une créature pousse ce plafond à `50%`
- porter quelqu'un ajoute `30` de poids
- en combat non armé, chaque `1% Encumbrance = 1% Strength XP`

Conséquence pratique :

- pour l'entraînement passif : charge lourde + marche longue + port d'un corps
- pour l'entraînement actif : arts martiaux encombrés ou arme au-dessus de sa `Strength` réelle, mais sans excès suicidaire

Erreur classique :

- viser `100% Encumbrance` partout ; cela détruit mobilité, `Dodge` et sécurité

#### `Toughness`

Le wiki confirme :

- `Damage Resistance (%) = -65 + 1.3 x Toughness`
- `KO point = -10 - 0.75 x Toughness`
- la `Wound Degeneration` descend de `1.7` à environ `0.03` entre `0` et `100`
- prendre des dégâts contre plus fort accélère énormément l'XP

Doctrine :

- la `Toughness` monte en survivant à des combats perdus, pas en écrasant des faibles
- se relever au lieu de rester en `playing dead` est un accélérateur majeur, mais très dangereux

Usage sûr relatif :

- encaisser dans des combats où une ville, des gardes ou une seconde ligne peuvent encore sauver l'unité

#### `Dexterity`

Le wiki confirme :

- XP liée au ratio `Cut / total damage`
- arme sans `Cut` = `0` XP de `Dexterity`
- `Martial Arts` donne l'XP maximale `1:1`
- l'attaque gagne `+0.00228` vitesse par niveau de `Dexterity`

Doctrine :

- arme rapide, faible qualité, forte part `Cut`
- prolonger le combat plutôt que maximiser le dégât par coup
- éviter les armes purement contondantes si l'objectif principal est `Dexterity`

#### `Stealth`

Le wiki confirme :

- l'obscurité, la distance, le couvert et la charge modifient fortement l'efficacité
- l'armure lourde et le poids pénalisent la furtivité
- au-dessus de `30` effectif, le personnage gagne l'animation de course furtive rapide

Doctrine :

- voyager léger
- s'entraîner à proximité d'hostiles ou de grandes masses de neutres
- utiliser la nuit et les angles morts plutôt que forcer des traversées en pleine lumière

#### `Martial Arts`

Le wiki confirme :

- l'entraînement accélère contre plus fort via `Stronger Opponent Logic`
- porter une armure qui réduit les `Martial Arts` et se surcharger accélère la montée
- la `Strength` requise vaut `80%` du niveau de `Martial Arts`
- les organiques subissent du `recoil` sans prothèses ou sans total combiné `Martial Arts + Toughness = 200`

Doctrine :

- monter d'abord une base de `Strength`
- accepter des malus contrôlés pour gagner plus d'XP
- éviter de former un martial artist organique isolé contre robots ou armures métalliques lourdes

### 16.5. Routes économiques de début, milieu et fin de partie

#### Début

Objectif :

- survivre sans immobiliser le personnage

Routes robustes :

- minage proche d'une ville sûre
- récupération de butin après combats PNJ
- petite revente locale
- premiers vols ciblés si build furtif

#### Milieu

Objectif :

- augmenter la marge sans créer une logistique ingérable

Approches rentables :

- commerce longue distance avec `Trade Goods`
- chasse ciblée sur œufs, peaux, têtes de prime et trophées
- artisanat simple à marge stable

#### Fin

Objectif :

- transformer la richesse en puissance structurelle

Pivots :

- industrie propre
- base spécialisée
- ruines et artefacts
- captures de chefs et exploitation politique du monde

### 16.6. Passer du nomadisme à l'outpost

La transition vers un `Outpost` ne doit pas être émotionnelle mais conditionnelle.

#### Conditions minimales raisonnables

- escouade capable de survivre à une attaque sans s'effondrer immédiatement
- économie capable de financer les premiers trous de production
- accès régulier à `Building Materials`, `Iron Plates`, nourriture et soins
- au moins une lecture claire du site via `Prospecting`

#### Signes qu'il est trop tôt

- la nourriture est déjà instable en ville
- personne ne peut tenir une porte
- vous n'avez pas encore de réponse fiable à la faune locale
- l'escouade dépend d'une seule unité forte

#### Signes qu'il est temps

- les déplacements de ravitaillement coûtent plus cher que de produire
- vous commencez à accumuler les plans, les artefacts et les ouvriers
- vous savez déjà quelle chaîne vous voulez produire

### 16.7. Gestion avancée des raids et de la défense

Une base défendable n'est pas une base "avec des murs". C'est une base dont les combats se passent là où vous voulez.

#### Principes

- forcer l'ennemi à passer par une seule porte
- garder les travailleurs hors de la première ligne
- poser les tourelles là où les tirs ont un angle propre
- éviter les fausses enceintes avec ouvertures invisibles

#### Défense passive

- murs fermés
- porte solide
- tourelles
- réserves de soins et de nourriture
- batteries si l'économie repose sur le vent

#### Défense active

- tank devant la porte
- tireurs en hauteur
- réserve médicale en retrait
- équipe mobile pour intercepter les casseurs de mur ou les intrus entrés par erreur de pathfinding

### 16.8. Build d'équipement selon race et rôle

#### Frontline shek ou humain fort

- armes lourdes ou sabres / hackers selon contexte
- armure lourde ou moyenne lourde
- recherche d'endurance et de tenue de ligne

#### Tireur rapide

- armure légère
- bonus `Dexterity` / précision quand possible
- poids total réduit pour rester mobile

#### Voleur / infiltrateur

- équipement à bonus `Stealth`
- faible poids
- pas de sac pénalisant pendant l'action

#### Martial artist

- attention absolue à `Strength`
- éviter surcharge permanente en vrai combat
- usage stratégique des prothèses pour supprimer le `recoil`

#### `Skeleton`

- énorme confort pour voyages hostiles, robotique et arts martiaux
- contrepartie diplomatique importante dans les zones anti-tech et anti-skeleton

### 16.9. Routes de recherche prioritaire

#### Priorité 1 : confort vital

- stockage
- énergie simple
- soins
- bancs de base

#### Priorité 2 : stabilité productive

- raffinage
- agriculture adaptée au biome
- batteries
- automatisation élémentaire par `Jobs`

#### Priorité 3 : montée technologique

- meilleurs bancs de recherche
- artisanat spécialisé
- robotique
- défenses avancées

#### Priorité 4 : très haute techno

- `Hydroponics`
- chaînes complexes
- recherche à `AI Core`

Principe général :

- ne pas rechercher "tout ce qui brille" ; rechercher ce qui supprime votre prochain goulet

### 16.10. Préparation à l'exploration de ruines de haut niveau

Les ruines de haut niveau ne demandent pas seulement du DPS. Elles demandent :

- autonomie
- réparation / soin
- gestion du poids
- réponse aux robots
- plan de retour

#### Composition conseillée

- 1 à 2 tanks
- 1 à 2 tireurs
- 1 spécialiste `Lockpicking` / `Stealth`
- 1 médecin / roboticien fiable
- portage suffisant sans ruiner la vitesse

#### Check mental avant départ

- assez de soins organiques et robotiques
- assez de nourriture pour l'aller-retour
- sacs adaptés au type de loot attendu
- capacité réelle à battre ou contourner des `Security Spiders`
- route de retraite vers une ville, `Waystation` ou lit sûr

### 16.11. Erreurs de micromanagement les plus fréquentes

- laisser des sacs de combat équipés en mêlée
- oublier l'exigence réelle de `Strength` d'une arme
- vouloir entraîner `Dodge` ou `Martial Arts` en étant trop encombré
- lancer une base avant d'avoir réglé nourriture, énergie et pression de faction
- envoyer des tireurs sans angle sûr
- croire qu'une ville proche suffit à sauver une route infestée de `Beak Things`
- surentraîner tout le monde dans tout, au lieu de spécialiser
- remplir les `Jobs` sans ordre logique
- partir en ruine lourde sans capacité de retraite

### Synthèse stratégique

- la progression avancée de `Kenshi` consiste moins à devenir "plus fort partout" qu'à aligner correctement rôle, équipement, biome, route et objectif
- le meilleur entraînement est presque toujours un entraînement avec malus contrôlé, pas un entraînement maximaliste et suicidaire
- une petite escouade spécialisée dépasse vite une grande escouade médiocre
- la richesse devient vraiment utile quand elle se convertit en stabilité : soins, vitesse, recherche, automatisation, défense
- les meilleurs joueurs de `Kenshi` ne gagnent pas parce qu'ils tuent tout ; ils gagnent parce qu'ils savent quand éviter, quand capturer, quand commercer et quand seulement construire

### Résumé opérationnel de la Partie 16

| Point clé | À retenir |
|---|---|
| Solo | excellent pour mobilité, vol, repérage, mais très punissant en cas de KO |
| Escouade | supérieure pour ruines, industrie, soins croisés, captures et base |
| `Strength` déplacement | cap pratique à `25%` XP à `70% Encumbrance`, `50%` en portant quelqu'un |
| `Strength` combat | `1% Encumbrance = 1% Strength XP` en `Martial Arts` |
| `Toughness` | `DR = -65 + 1.3 x Toughness` ; monte en survivant à des combats durs |
| `Dexterity` | dépend du ratio `Cut / total damage` ; arme sans `Cut` = `0` XP |
| `Stealth` | poids, blessures, lumière et distance sont déterminants |
| `Martial Arts` | exigence de `Strength = 80%` du niveau ; `recoil` dangereux pour organiques |
| Transition `Outpost` | à faire quand économie, survie et site sont déjà maîtrisés |
| Défense de base | contrôler l'angle d'entrée vaut plus qu'ajouter des murs partout |
| Recherche | prioriser le prochain goulet, pas la techno la plus prestigieuse |
| Ruines avancées | toujours préparer le retour, pas seulement l'entrée |

## Partie 17 - Annexes de référence

Cette dernière partie sert d'outil de consultation rapide. Elle ne remplace pas les explications détaillées des parties précédentes ; elle les compacte pour un usage pratique en cours de partie.

### 17.1. Glossaire bilingue français / anglais des termes de `Kenshi`

| Français | Terme en jeu / anglais | Remarque pratique |
|---|---|---|
| Début de partie | `Game Start` / `Choose Your Beginning` | scénario initial |
| Escouade | `Squad` | groupe contrôlé |
| Relations | `Relations` | réputation de faction |
| Prime | `Bounty` | recherchés, remise contre argent / relations |
| Importer une partie | `Import Game` | réinitialisation partielle du monde |
| Vitesse de combat | `Combat Speed` | vitesse attaque / blocage |
| Vitesse de déplacement en combat | `Combat Move Speed` | dépend surtout de la race |
| Dégâts tranchants | `Cut Damage` | saignement, blessures qui dégénèrent |
| Dégâts contondants | `Blunt Damage` | KO rapides, peu de saignement |
| Saignement | `Bleeding` | perte de sang |
| Dégénérescence des blessures | `Wound Degeneration` | aggravation automatique des grosses plaies |
| Point de KO | `KO point` | seuil de conscience négatif |
| Coma de récupération | `Recovery Coma` | inconscience profonde |
| Faire le mort | `Playing Dead` | état passif après défaite |
| Premiers secours | `Field Medic` | vitesse / efficacité des soins organiques |
| Robotique | `Robotics` | réparation robotique et prothèses |
| Attelle | `Splint` / `Splint Kit` | stabilisation des membres |
| Kit de réparation squelette | `Skeleton Repair Kit` | soin mécanique portable |
| Lit de réparation squelette | `Skeleton Repair Bed` | soin / wear and tear |
| Encombrement | `Encumbrance` | pénalise vitesse, esquive, arts martiaux |
| Furtivité | `Stealth` | détection, infiltration |
| Vol | `Thievery` | prise d'objets |
| Crochetage | `Lockpicking` | serrures, cages, coffres |
| Assommage furtif | `Assassination` | KO par derrière |
| Déguisement | `Disguise` | infiltration via uniforme |
| Vol d'uniforme | `Uniform Theft` | crime spécifique |
| Contrebande | `Contraband` | marchandises illégales |
| Marchandises commerciales | `Trade Goods` | vente à pleine valeur |
| Travail manuel | `Labouring` | minage et machines simples |
| Recherche | `Science` / `Research` | progression technologique |
| Banc de recherche | `Research Bench` | station de recherche |
| Niveau technologique | `Tech Level` | palier de recherche |
| Avant-poste | `Outpost` | base du joueur |
| Prospection | `Prospecting` | eau, vent, fertilité, minerais |
| Tourelles | `Turrets` | défense fixe |
| Jour de prière | `Prayer Day` | pression `Holy Nation` |
| Collecteur d'impôts | `Tax Collector` | pression `United Cities` |
| Tournée de tribut | `Tribute Round` | pression `Shek Kingdom` |
| États du monde | `World States` | changements politiques globaux |
| Remplacement de ville | `Town Override` | ville reprise / modifiée |
| Pacificateur | `Pacifier` | réparation payante de relations |
| Ruines anciennes | `Ancient Locations` | laboratoires, armureries, ateliers |
| Laboratoire antique | `Ancient Lab` | ruine technologique |
| Bibliothèque perdue | `Lost Library` | livres / cartes / artefacts |
| Atelier complexe | `Workshop Complex` | `Engineering Research` |
| Cœur d'IA | `AI Core` | techno très avancée |
| Livre scientifique antique | `Ancient Science Book` | recherche avancée |
| Recherche d'ingénierie | `Engineering Research` | infrastructure / industrie |
| Arme `Meitou` | `Meitou` | meilleur grade d'arme |
| Portée | `Reach` | distance utile d'une arme |
| Couverture | `Coverage` | chance que l'armure s'applique |

### 17.2. Tableaux récapitulatifs des races et multiplicateurs

#### Tableau synthétique des races jouables principales

| Race | `Combat Move Speed` | Faim | Saignement | Guérison | PV marquants | Restrictions majeures | Profil pratique |
|---|---:|---:|---:|---:|---|---|---|
| `Greenlander` | `1.0` | `1.0` | `1.0` | `1.0` | `100` partout | aucune majeure | race neutre, sans malus d'XP |
| `Scorchlander` | `1.0` | `0.9` | `0.9` | `1.1` | `100` partout | aucune majeure | humain furtif / artisan |
| `Shek` | `1.0` | `1.25` | `0.9` | `0.8` | `125` par membre | plusieurs casques interdits | frontliner organique |
| `Hive Prince` | `1.2` | `0.5` | `0.3` | `1.0` | `80` partout | pas de chaussures, tête/chemises limitées | éclaireur / voleur / science |
| `Hive Worker Drone` | `1.2` | `0.5` | `0.3` | `1.0` | tête `125`, tronc/membres `75` | pas de chaussures, tête/chemises limitées | ouvrier / fermier / tourellier |
| `Hive Soldier Drone` | `1.1` | `0.6` | `0.3` | `1.0` | tête `200`, reste `100` | pas de tête, pas de chaussures | mêlée simple et solide |
| `Skeleton` | `0.9` | `0` | `0.1` | `2.0` | `200` partout | pas de tête, chemise, chaussures | autonomie maximale, robotique |

#### Multiplicateurs et spécialisations marquantes

| Race | Bonus marquants documentés | Malus marquants documentés |
|---|---|---|
| `Greenlander` | aucun multiplicateur d'XP négatif ou positif notable | aucun |
| `Scorchlander` | profil furtivité / artisanat d'équipement | moins bon en `Strength` que l'humain neutre |
| `Shek` | excellent profil de combat lourd / `Toughness` | furtivité et rôles techniques moins bons |
| `Hive Prince` | profil `Stealth`, perception, utilité | très faible robustesse des membres |
| `Hive Worker Drone` | `Toughness`, `Dexterity`, `Stealth`, `Thievery`, `Athletics`, `Turrets`, `Engineer`, `Labouring`, `Farming` à `1.2` | `Strength`, `Science`, `Cooking` à `0.8` |
| `Hive Soldier Drone` | `Toughness`, `Melee Attack` à `1.2` | `Weapon Smith`, `Armour Smith`, `Engineer`, `Farming`, `Field Medic`, `Perception`, `Robotics`, `Science`, `Cooking` à `0.8` |
| `Skeleton` | `Turrets`, `Robotics`, `Heavy Weapons` à `1.2` | `Thievery`, `Stealth`, `Dodge` à `0.8` |

#### Raccourci race -> rôle

| Rôle | Races pratiques |
|---|---|
| Tank mêlée | `Shek`, `Skeleton`, `Hive Soldier Drone` |
| Éclaireur | `Scorchlander`, `Hive Prince`, `Hive Worker Drone` |
| Voleur / infiltrateur | `Scorchlander`, `Hive Prince`, `Hive Worker Drone` |
| Tireur | `Hive Prince`, `Scorchlander`, `Skeleton` |
| Fermier / ouvrier | `Greenlander`, `Hive Worker Drone` |
| Scientifique | `Greenlander`, `Hive Prince`, `P4 Unit` |
| Roboticien | `Skeleton`, `P4 Unit` |
| Tourellier | `Hive Worker Drone`, `Skeleton` |

### 17.3. Tableaux des armes, classes, qualités et usages

#### Classes d'armes

| Classe | Profil général | Meilleurs usages | Faiblesses majeures |
|---|---|---|---|
| `Katanas` | rapides, saignement élevé | humains peu blindés, duel mobile | très mauvaises sur robots / armures |
| `Sabres` | équilibrées, défensives | stabilité, ligne, polyvalence | moins explosives que d'autres classes |
| `Hackers` | mix `Cut` / `Blunt`, AP solide | anti-robot, armure, fin de partie | parfois plus lourdes / lentes |
| `Heavy Weapons` | dégâts massifs | burst, anti-faune, grosses cibles | exigence énorme de `Strength`, indoors |
| `Polearms` | portée, bonus animaux | anti-faune, contrôle d'approche | gros malus indoors |
| `Blunt` | KO et dégâts contondants | neutralisation, anti-armure relative | peu de saignement, tue moins vite après combat |

#### Qualités d'armes

| Grade | Niveau indicatif |
|---|---:|
| `Rusted Junk` | `1` |
| `Old Refitted Blade` | `20` |
| `Refitted Blade` | `25` |
| `Catun No.1` | `30` |
| `Catun No.2` | `35` |
| `Catun No.3` | `40` |
| `Edge Type 1` | `70` |
| `Edge Type 2` | `75` |
| `Edge Type 3` | `80` |
| `Meitou` | sommet absolu |

#### Rappels sur les grades

- `Meitou` est le plus haut grade du jeu
- `Edge Type 2` peut nécessiter un `critical success`
- `Edge Type 3` et `Meitou` ne sont pas craftables normalement en vanilla

#### Usages rapides par cible

| Cible / contexte | Classe recommandée |
|---|---|
| Humains peu blindés | `Katanas`, `Sabres` rapides |
| Robots | `Hackers`, certaines `Heavy Weapons` |
| Faune agressive | `Polearms`, `Heavy Weapons` |
| Intérieurs / ruines | `Sabres`, armes courtes secondaires |
| Frontline stable | `Sabres`, `Hackers` |
| Duel à dégâts lourds | `Heavy Weapons` |

#### Références `Meitou` célèbres

| Arme | Classe | Porteur / lieu |
|---|---|---|
| `Falling Sun` | `Heavy Weapons` | `Mad Cat-Lon` à `Cat-Lon's Exile` |
| `Fragment Axe` | `Heavy Weapons` | `Esata` à `Admag` |
| `Paladin's Cross` | `Hackers` | `Holy Lord Phoenix` à `Blister Hill` |
| `Foreign Sabre` | `Sabres` | `Bugmaster` au `Throne of the Bugmaster` |
| `Nodachi` | `Katanas` | `Savant` à `Skinhouse HQ` |
| `Naginata` | `Polearms` | `Crab Queen` à `Crab Town` |
| `Heavy Polearm` | `Polearms` | `Screamer the False` à `Tower of Abuse` |
| `Heavy Jitte` | `Blunt` | `General Hat-12` à `Ashland Dome IV` |

### 17.4. Tableaux des armures et pénalités

#### Classes d'armure

| Classe | `Cut class` | `Blunt class` | `Athletics` | `Combat Speed` | `Stealth` |
|---|---:|---:|---|---|---|
| `Cloth` | `0.4` | `0.03` | `1 à 1` | `1 à 1` | `1 à 1` |
| `Light` | `0.8` | `0.21` | `1 à 1` | `1 à 1` | `1 à 1` |
| `Medium` | `0.9` | `0.27` | `0.85 à 1` | `1 à 1` | `0.9 à 0.9` |
| `Heavy` | `1.0` | `0.3` | `0.8 à 0.95` | `0.9 à 1` | `0 à 0.4` |

#### Matériaux d'armure

| Matériau | `Cut` | `Blunt` | `Harpoon` |
|---|---:|---:|---:|
| `Cloth` | `0.1` | `1` | `0` |
| `Leather` | `0.55` | `1.33...` | `0.35` |
| `Chain` | `0.6` | `1` | `0.6` |
| `Plate` | `0.75` | `2` | `0.9` |

#### Rappels importants

- une seule pièce ne peut pas dépasser `90%` de `Cut Resistance`
- les `Shirts` ont leurs résistances multipliées par `0.8`
- le `Coverage` est une chance d'application, pas une réduction moyenne directe

#### Sacs à dos principaux

| Sac | Taille | Poids | Réduction d'encombrement | Malus combat | `Combat Speed` | `Stealth` | `Dodge` |
|---|---:|---:|---:|---:|---:|---:|---:|
| `Small Thieves Backpack` | `64` | `1 kg` | `60%` | `0` | `1.00x` | `1.00x` | `1.00x` |
| `Thieves Backpack` | `140` | `2 kg` | `60%` | `-2` | `1.00x` | `1.00x` | `1.00x` |
| `Small Backpack` | `64` | `1 kg` | `50%` | `-2` | `0.95x` | `0.85x` | `0.85x` |
| `Medium Backpack` | `140` | `4 kg` | `50%` | `-5` | `0.90x` | `0.50x` | `0.50x` |
| `Large Backpack` | `240` | `8 kg` | `50%` | `-10` | `0.80x` | `0.25x` | `0.25x` |
| `Bull Backpack` | `400` | `6 kg` | `90%` | `-4` | `0.80x` | `1.00x` | `1.00x` |
| `Garru Backpack` | `400` | `6 kg` | `90%` | `-4` | `0.80x` | `1.00x` | `1.00x` |

#### Lecture rapide

- meilleur sac de combat humanoïde : `Small Thieves Backpack`
- meilleur compromis transport / combat : `Thieves Backpack`
- meilleur portage brut : `Large Backpack`
- meilleur portage animal : `Bull Backpack` / `Garru Backpack`

### 17.5. Tableaux des nourritures et rendement nutritionnel

#### Valeurs nutritionnelles utiles

| Nourriture | Nutrition |
|---|---:|
| `Dried Meat` | `15` |
| `Raw Meat` | `15` |
| `Bread` | `30` |
| `Rice Bowl` | `25` |
| `Cooked Vegetables` | `25` |
| `Chewsticks` | `20` |
| `Gohan` | `75` |
| `Meatwrap` | `50` |
| `Dustwich` | `70` |
| `Foodcube` | `75` |
| `Ration Pack` | `125` |
| `Ancient Nutri-Rations` | `125` |

#### Rappels de consommation

- chaque point de nutrition remplit `1` point de faim
- les personnages mangent automatiquement sous `250` de faim
- certains attendent sous `200` si seuls des ingrédients sont disponibles
- la nourriture ne se périme pas
- l'eau n'est pas nécessaire à la survie

#### Cas raciaux utiles

- `Scorchlander` peut manger `Raw Meat`
- les `Hivers` peuvent manger `Raw Meat`
- `Foul Raw Meat` est consommable par les animaux, `Hive Worker Drone` et `Hive Soldier Drone`

### 17.6. Tableaux des cultures, fertilité et climat

#### Compatibilité environnementale

| Culture | `Arid` | `Green` | `Swamp` |
|---|---:|---:|---:|
| `Cactus` | `100%` | `0%` | `0%` |
| `Cotton` | `0%` | `100%` | `0%` |
| `Greenfruit` | `0%` | `100%` | `0%` |
| `Hemp` | `40%` | `100%` | `100%` |
| `Riceweed` | `0%` | `0%` | `100%` |
| `Wheatstraw` | `50%` | `100%` | `0%` |

#### Productivité agricole utile

| Culture | Eau / jour | Croissance | Production petite ferme |
|---|---:|---:|---:|
| `Cactus` | `2` | `24 h` | `16` |
| `Greenfruit` | `10` | `23.33 h` | `40` |
| `Hemp` | `6` | `21.6 h` | `25` |
| `Riceweed` | `10` | `15 h` | `30` |
| `Wheatstraw` | `5` | `22 h` | `25` |

#### Hydroponie

- `Hydroponics` supprime la dépendance à l'environnement et à la fertilité
- requiert `Research Bench V`
- requiert `AI Core`

### 17.7. Tableaux des factions, relations et zones d'influence

#### Seuils diplomatiques pratiques

| Seuil / événement | Valeur |
|---|---:|
| Hostilité pratique | autour de `-30 Relations` |
| Alliance pratique | `+50 Relations` |
| Prime remise par dialogue | généralement `+2 Relations` |
| Prime remise à la `Holy Nation` sans paiement | souvent `+5 Relations` |

#### Grandes puissances

| Faction | Profil | Pression principale | Zone / influence générale |
|---|---|---|---|
| `Holy Nation` | théocratique, xénophobe, anti-tech | `Prayer Day`, contrôles, hostilité envers `Skeletons` / prothèses | nord-ouest / vallée d'Okran |
| `United Cities` | esclavagiste, marchande, fiscale | `Tax Collector`, illégalité de certains produits | est / sud-est urbain |
| `Shek Kingdom` | martial, honneur, combat | `Tribute Round` | ouest et sud-ouest shek |
| `Western Hive` | commerciale, neutre, territoriale | peu de pression politique directe sur le joueur | `Vain` et zones voisines |
| `Tech Hunters` | exploration, ruines, savoir | pas de fiscalité politique classique | relais, villes tech, ruines |
| `Machinists` | érudits techniques | rôle surtout informatif et thématique | nord technologique |

#### Factions mineures à très fort impact

| Faction | Impact principal |
|---|---|
| `Anti-Slavers` | rupture avec le bloc esclavagiste |
| `Flotsam Ninjas` | choix de camp explicite contre la `Holy Nation` |
| `Slave Traders` | cœur de l'esclavage institutionnel |
| `Dust Bandits` | nuisance de début de partie |
| `Cannibals` | enlèvement et consommation des organiques |
| `Black Dragon Ninjas` | raids / infiltration / hostilité ciblée |
| `Reavers` | captures et contrôle du sud-est |
| `Skin Bandits` | menace extrême tardive |
| `Crab Raiders` | alliance possible via `Crab Tournament` |

#### Cas particuliers mémorables

| Cas | Effet |
|---|---|
| `Pacifiers` | `15,000` à `100,000 Cats`, avec fortes restrictions |
| `Moll` remise à `Holy Nation` | `+80 Holy Nation`, `-75 Flotsam Ninjas` |
| `Crab Tournament` gagné | `+200 Crab Raiders` |
| Mort / capture de chefs | déclenche souvent `World States` / `Town Overrides` |

### 17.8. Tableaux des matériaux, chaînes de production et recherches

#### Ressources de recherche globales

| Ressource | Total global pour tout rechercher | Notes |
|---|---:|---|
| `Books` | `306` | socle du début / milieu |
| `Ancient Science Book` | `154` | illégal en `Holy Nation` |
| `Engineering Research` | `19` | infrastructure et industrie avancées |
| `AI Core` | `32` | techno très haute, `Hydroponics`, `Tech Level 6` |

#### Sources fiables rappelées

| Ressource | Sources utiles |
|---|---|
| `Ancient Science Book` | `Scraphouse`, `Travel and Repairs Shop`, ruines |
| `Engineering Research` | `Post-Ancient Workshop`, `Workshop Complex`, `Deadland Workshop` |
| `AI Core` | `Ancient Tech Labs`, certains dômes / ruines, `Scraphouse` |

#### Chaînes de transformation

| Chaîne | Ratio |
|---|---|
| `Raw Stone -> Building Materials` | `2 -> 1` |
| `Raw Iron -> Iron Plates` | `1 -> 1` |
| `10 Wheatstraw -> 1 Strawflour` | `Grain Silo` |
| `20 Wheatstraw + 1 Water -> 1 Grog` | `Grog Machine` |
| `20 Cactus + 1 Water -> 1 Cactus Rum` | `Rum Still` |
| `4 Wheatstraw -> Fuel` | production de `Fuel` |

#### Déverrouillages très structurants

| Recherche / palier | Effet |
|---|---|
| `Research Bench II -> VI` | efficacité de `90%` à `110%` |
| `Tech Level 6` | techno de fin de partie |
| `Hydroponics` | agriculture indépendante du biome |
| robotique avancée | prothèses / réparation / craft |
| automatisation minière avancée | chaîne lourde industrielle |

### 17.9. Checklist de création de base

#### Avant la fondation

- vérifier `Prospecting` : eau, vent, fertilité, cuivre, fer, pierre
- vérifier les voisins politiques : `Tax Collector`, `Prayer Day`, `Tribute Round`, raids
- vérifier la faune locale
- vérifier la distance à la ville / `Waystation` la plus proche
- préparer `Building Materials`, `Iron Plates`, nourriture, soins

#### Fondation minimale

- poser un premier abri
- poser stockage de base
- sécuriser une source d'eau / d'énergie
- sécuriser au moins une chaîne alimentaire ou un ravitaillement fiable
- prévoir un vrai couloir de défense avant l'agrandissement

#### Avant l'autonomie annoncée

- batteries posées si l'énergie dépend du vent
- stockages adaptés à chaque étape
- `Jobs` ordonnés correctement
- défense lisible autour de la porte
- capacité à survivre à un raid sans intervention externe immédiate

### 17.10. Checklist d'expédition de ruines

- équipe capable de battre ou contourner des `Security Spiders`
- soins organiques et robotiques suffisants
- nourriture pour aller-retour
- `Lockpicking` ou force d'ouverture adaptée
- vitesse minimale cohérente avec la zone
- sacs prévus pour livres / artefacts / composants
- plan de retraite vers ville, lit ou relais
- attention à la météo (`Acid Rain`, `Gas`, `Burning`)
- ne pas surcharger tous les combattants avant le retour

### 17.11. Checklist de contrebande et de commerce

- vérifier la légalité locale avant l'entrée en ville
- séparer cargaison de contrebande et équipement de combat
- connaître la ville de vente avant l'achat
- utiliser le bon animal / sac pour le portage
- protéger les unités lentes ou chargées
- éviter les itinéraires à `Beak Things` si l'escorte est faible
- anticiper contrôles de garde et fouilles
- ne pas confondre marge brute et marge réellement transportable
- se rappeler que les objets volés se revendent souvent à `50%`
- privilégier les `Trade Goods` pour le commerce pur

### 17.12. Index alphabétique final des systèmes, objets, factions et créatures

#### A

- `Acid Rain`
- `AI Core`
- `Ancient Lab`
- `Ancient Science Book`
- `Ancient Tech Lab`
- `Anti-Slavers`
- `Armour Smith`
- `Assassination`
- `Athletics`

#### B

- `Backpacks`
- `Bandits`
- `Beak Thing`
- `Beds`
- `Black Dragon Ninjas`
- `Black Desert`
- `Blood Spider`
- `Blunt Damage`
- `Books`
- `Bugmaster`
- `Bull Backpack`

#### C

- `Cannibals`
- `Cats`
- `Cat-Lon's Exile`
- `Combat Speed`
- `Combat Move Speed`
- `Contraband`
- `Copper`
- `Cooking`
- `Crab Raiders`
- `Crossbows`
- `Cut Damage`

#### D

- `Damage Resistance`
- `Deadlands`
- `Dexterity`
- `Disguise`
- `Dodge`
- `Dust Storms`
- `Dust Bandits`

#### E

- `Edge Type`
- `Encumbrance`
- `Engineer`
- `Engineering Research`

#### F

- `Factions`
- `Faim`
- `Farming`
- `Field Medic`
- `First Aid Kit`
- `Flotsam Ninjas`
- `Fog Prince`
- `Fogmen`
- `Foodcube`

#### G

- `Garru`
- `Garru Backpack`
- `Gas`
- `Game Start`
- `Gohan`
- `Goat`
- `Great White Gorillo`
- `Greenfruit`
- `Grog`

#### H

- `Hackers`
- `Hashish`
- `Heavy Armour`
- `Heavy Weapons`
- `Hemp`
- `Hive Prince`
- `Hive Soldier Drone`
- `Hive Worker Drone`
- `Holy Nation`
- `Hydroponics`

#### I

- `Import Game`
- `Industrial Lifter Arm`
- `Iron Plates`

#### J

- `Jobs`

#### K

- `Katanas`
- `King Gurgler`
- `KO point`

#### L

- `Labouring`
- `Lantern`
- `Leviathan`
- `Leviathan Pearl`
- `Lockpicking`
- `Lost Library`

#### M

- `Martial Arts`
- `Meatwrap`
- `Medical Items`
- `Megacrab`
- `Meitou`
- `Melee Attack`
- `Melee Defence`
- `Mongrel`

#### N

- `Nutrition`

#### O

- `Ore Drill`
- `Outpost`

#### P

- `Pacifier`
- `Pack Bull`
- `Perception`
- `Playing Dead`
- `Polearms`
- `Prayer Day`
- `Precision Shooting`
- `Prospecting`

#### R

- `Races`
- `Ration Pack`
- `Raw Iron`
- `Raw Meat`
- `Raw Stone`
- `Recovery Coma`
- `Relations`
- `Research Bench`
- `Riceweed`
- `River Raptor`
- `Robotics`
- `Robot Limbs`

#### S

- `Sabres`
- `Science`
- `Scorchlander`
- `Security Spider`
- `Shek`
- `Shek Kingdom`
- `Shop Counter`
- `Skeleton`
- `Skeleton Repair Bed`
- `Skeleton Repair Kit`
- `Skin Bandits`
- `Skin Spider`
- `Slavery`
- `Splint Kit`
- `Stealth`
- `Stealth Leg`
- `Strength`
- `Stronger Opponent Logic`
- `Swamp`

#### T

- `Tax Collector`
- `Tech Hunters`
- `Tech Level`
- `Thievery`
- `Toughness`
- `Town Override`
- `Trade Goods`
- `Tribute Round`
- `Turrets`

#### U

- `United Cities`
- `Uniform Theft`

#### V

- `Venge`

#### W

- `Waystation`
- `Weapon Smith`
- `Wheatstraw`
- `World States`
- `Workshop Complex`

### Conclusion générale

`Kenshi` est un jeu de systèmes qui se croisent : statistiques, blessures, faim, climat, équipement, politique, routes, artisanat, automation, exploration. La puissance réelle n'y vient presque jamais d'une seule variable. Elle vient de l'alignement entre :

- la bonne race pour le bon rôle
- la bonne charge pour la bonne vitesse
- la bonne arme pour la bonne cible
- la bonne base au bon endroit
- la bonne diplomatie pour le bon projet

Le joueur qui comprend cela ne "subit" plus `Kenshi` : il l'exploite.

