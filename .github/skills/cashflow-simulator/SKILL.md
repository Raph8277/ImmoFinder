---
name: cashflow-simulator
description: "Simulation financiere immobiliere : cashflow, rentabilite brute/nette/net-net, TRI, credit immobilier, fiscalite LMNP. Use when: simuler un investissement, calculer la rentabilite, estimer le cashflow, credit immobilier, financement, TRI."
argument-hint: "Prix, loyer, charges, apport, taux credit, duree"
---

# Simulateur de cashflow immobilier

## Quand utiliser
- Simuler un investissement locatif complet
- Calculer rentabilite et cashflow precis
- Comparer plusieurs scenarios (apport, duree, loyer)
- Evaluer l impact fiscal (LMNP vs location nue)

## Procedure

### 1. Collecte des parametres
Parametres obligatoires :
- Prix d achat
- Surface (m2)
- Loyer mensuel estime

Parametres optionnels (valeurs par defaut) :
- Apport : 0 EUR
- Taux credit : 3.5%
- Duree credit : 20 ans
- Frais de notaire : 8% (ancien) ou 3% (neuf)
- Budget travaux : 0 EUR
- Charges copro : 0 EUR/mois
- Taxe fonciere : 500 EUR/an
- Assurance PNO : 150 EUR/an
- Vacance locative : 5%
- Frais de gestion : 0% (gestion directe) ou 8% (agence)

### 2. Calculs
Appliquer les [formules de reference](./references/formules.md)

### 3. Scenarios
Produire 3 scenarios :
- **Optimiste** : loyer haut, vacance 3%, pas de travaux imprevus
- **Realiste** : loyer median, vacance 5%, provision imprevus
- **Pessimiste** : loyer bas, vacance 10%, travaux

### 4. Format de sortie

```
PARAMETRES
- Prix : X EUR | Travaux : X EUR | Total investi : X EUR
- Apport : X EUR | Credit : X EUR sur X ans a X%

REVENUS
- Loyer brut annuel : X EUR
- Loyer net (apres vacance X%) : X EUR

CHARGES ANNUELLES
- Mensualite credit : X EUR/mois (X EUR/an)
- Charges copro : X EUR/an
- Taxe fonciere : X EUR/an
- Assurance PNO : X EUR/an
- Provision travaux : X EUR/an
- TOTAL charges : X EUR/an

RENTABILITE
- Rendement brut : X%
- Rendement net : X%
- Rendement net-net (apres fiscalite) : X%

CASHFLOW
- Cashflow mensuel : X EUR
- Cashflow annuel : X EUR

TRI (sur 10 ans) : X%
```