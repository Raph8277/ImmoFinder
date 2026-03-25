---
name: recherche-immobiliere
description: "Recherche et filtrage d annonces immobilieres pour investissement. Use when: chercher des biens, trouver des annonces, filtrer des opportunites, shortlist, comparaison marche, SeLoger, Leboncoin, Bienici."
argument-hint: "Ville, budget, surface min, type de bien recherche"
---

# Recherche immobiliere

## Quand utiliser
- Constituer une shortlist de biens a analyser
- Comparer des opportunites sur un meme marche
- Filtrer les annonces selon criteres investisseur

## Procedure

### 1. Definir les criteres
Parametres de recherche :
- **Zone** : Chartres / Chateaudun / Eure-et-Loir
- **Budget** : min - max EUR
- **Surface** : min m2
- **Type** : studio, T2, T3, immeuble de rapport
- **DPE** : minimum acceptable (defaut : E)

### 2. Sources de recherche
Consulter les [criteres de filtrage](./references/criteres-filtrage.md) et rechercher sur :
- SeLoger (seloger.com)
- Leboncoin (leboncoin.fr)
- Bien ici (bienici.com)
- PAP (pap.fr)

### 3. Pre-filtrage
Exclure immediatement :
- DPE G (sauf prix ultra-decoce et plan travaux)
- Charges copro > 150 EUR/mois pour petit lot
- Residences de services LMNP (sauf demande explicite)
- Biens sans info de charges ou DPE (demander avant d analyser)

### 4. Scoring et classement
Pour chaque bien retenu, calculer :
- Prix/m2 vs moyenne secteur
- Rendement brut estime
- Score global /10

### 5. Format de sortie - Shortlist

Pour chaque bien (maximum 10) :

```
#X - [Type] [Surface]m2 - [Ville/Quartier]
Prix : X EUR (X EUR/m2) | DPE : X | Charges : X EUR/mois
Loyer estime : X EUR/mois | Rendement brut : X%
Score : X/10
Commentaire : [1-2 lignes]
Lien : [URL si disponible]
```

Classer du meilleur score au moins bon.

Terminer par un resume :
- TOP 1-3 a instruire en priorite
- Biens a ecarter et pourquoi
- Strategie recommandee pour la suite