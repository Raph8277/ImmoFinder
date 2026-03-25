---
name: copropriete-audit
description: "Audit de copropriete pour investissement immobilier. Use when: verifier une copropriete, analyser les charges, PV AG, syndic, fonds travaux, red flags copro, nombre de lots."
argument-hint: "Nombre de lots, charges mensuelles, travaux votes, infos syndic"
---

# Audit de copropriete

## Quand utiliser
- Avant achat dans une copropriete
- Verification de la sante financiere
- Detection des pieges courants

## Procedure

### 1. Donnees a collecter
- Nombre de lots
- Charges mensuelles (quote-part)
- Montant du fonds de travaux
- Derniers PV d AG (3 derniers)
- Nom et type de syndic (professionnel / benevole)
- Travaux votes ou a venir
- Impayes de charges dans la copro

### 2. Analyse
Appliquer les [criteres red flags](./references/red-flags.md) :

#### Taille de la copropriete
| Lots | Classification | Risque |
|------|---------------|--------|
| 1-10 | Petite | Faible si bien geree |
| 11-50 | Moyenne | Standard |
| 51-200 | Grande | Decisions lentes |
| 200+ | Tres grande | RED FLAG : usine, charges derivent |

#### Charges
| Charges/mois (studio-T2) | Evaluation |
|--------------------------|------------|
| < 60 EUR | Excellent |
| 60-100 EUR | Correct |
| 100-150 EUR | Alerte |
| > 150 EUR | RED FLAG |

#### Travaux
- Ravalement vote non paye : provision a prevoir
- Chauffage collectif a remplacer : cout majeur
- Ascenseur a renover : tres couteux
- Toiture : impact direct si dernier etage

### 3. Scoring copropriete (sur 10)
- Charges adaptees (3 pts)
- Pas de gros travaux a venir (3 pts)
- Syndic sain (2 pts)
- Impayes faibles (2 pts)

### 4. Verdict copropriete
- SAINE : score >= 7
- ACCEPTABLE : score 4-6
- RISQUEE : score <= 3