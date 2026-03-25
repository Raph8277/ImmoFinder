---
name: analyse-bien
description: "Analyse complete d un bien immobilier pour investissement locatif. Use when: analyser une annonce, evaluer un appartement, studio, T2, immeuble, verifier un bien, red flags, DPE, copropriete, prix au m2."
argument-hint: "Collez le contenu de l annonce ou decrivez le bien (prix, surface, DPE, charges, localisation)"
---

# Analyse de bien immobilier

## Quand utiliser
- Analyse d une annonce immobiliere (SeLoger, Leboncoin, Bien ici)
- Evaluation d un bien avant visite
- Pre-analyse pour decision GO / NO GO

## Procedure

### 1. Extraction des donnees
Extraire du contenu de l annonce :
- Prix de vente
- Surface (m2)
- Type (studio, T2, T3, immeuble)
- Localisation (ville, quartier)
- DPE
- Charges de copropriete
- Nombre de lots
- Etat (neuf, renove, a renover)
- Particularites (bail commercial, LMNP, PMR)

### 2. Analyse sectorielle
Consulter la [grille d analyse sectorielle](./references/grille-analyse.md) pour :
- Prix au m2 du marche local
- Tension locative
- Points forts / points de vigilance du quartier

### 3. Analyse financiere
- Calculer prix/m2 et comparer au marche
- Estimer loyer realiste
- Calculer rendement brut et net
- Identifier les couts caches (travaux, charges, vacance)

### 4. Analyse technique
Appliquer la [checklist technique](./references/checklist-technique.md) :
- DPE et implications reglementaires
- Etat du bati
- Surface utile vs totale
- Potentiel d optimisation

### 5. Verdict
- GO : prix correct, rendement >8% net, pas de red flag majeur
- DISCUTABLE : potentiel mais negociation necessaire ou risque identifie
- NO GO : red flags critiques ou rendement insuffisant
- Prix cible de negociation

## Format de sortie

```
DONNEES CLES
- Prix : X EUR | Surface : X m2 | Prix/m2 : X EUR
- DPE : X | Charges : X EUR/mois | Lots copro : X

ANALYSE SECTEUR
[quartier + dynamique + tension locative]

ANALYSE FINANCIERE
- Loyer estime : X EUR/mois
- Rendement brut : X%
- Rendement net : X%
- Cashflow estime : X EUR/mois

RED FLAGS
[liste des alertes]

VERDICT : [GO / NO GO / DISCUTABLE]
Prix cible : X EUR
Strategie : [LMNP / location nue / meuble / coloc / division]
```