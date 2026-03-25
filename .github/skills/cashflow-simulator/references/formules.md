# Formules financieres immobilieres

## 1. Rendement brut
rendement_brut = (loyer_annuel / prix_achat) x 100

## 2. Rendement net
cout_total = prix_achat + frais_notaire + travaux
charges_annuelles = charges_copro + taxe_fonciere + assurance_PNO + provision_travaux
loyer_net = loyer_annuel x (1 - taux_vacance)
rendement_net = ((loyer_net - charges_annuelles) / cout_total) x 100

## 3. Rendement net-net (apres fiscalite)

### LMNP au reel
- Amortissement bien : prix_achat / 30 (mobilier / 7)
- Charges deductibles : interets, charges copro, TF, assurance, travaux
- Si deficit : report possible
- Imposition : revenus BIC - amortissements - charges

### Location nue (micro-foncier)
- Abattement 30% si revenus fonciers < 15 000 EUR/an
- Sinon regime reel : charges deductibles

### Location meublee (micro-BIC)
- Abattement 50% si revenus < 77 700 EUR/an

## 4. Mensualite credit
mensualite = capital x (taux_mensuel / (1 - (1 + taux_mensuel)^(-nb_mois)))
taux_mensuel = taux_annuel / 12

## 5. Cashflow
cashflow_mensuel = loyer_mensuel - mensualite_credit - charges_mensuelles - (taxe_fonciere / 12) - provision_vacance

## 6. TRI (Taux de Rendement Interne)
Sur N annees :
- Flux initial : -(apport + frais_notaire + travaux)
- Flux annuels : cashflow_annuel + amortissement_capital
- Flux final (annee N) : valeur_revente - capital_restant_du

Le TRI est le taux r tel que : somme des flux actualises = 0

## 7. Prix cible de negociation
Pour atteindre rendement_cible :
prix_cible = loyer_net_annuel / (rendement_cible / 100) - frais_notaire - travaux

## 8. Effet de levier
rendement_fonds_propres = cashflow_annuel / apport_total x 100

## 9. Seuils de reference operationnels
- Cashflow positif = minimum requis
- Cashflow > 100 EUR/mois = bon
- Cashflow > 200 EUR/mois = excellent
- TRI > 10% sur 10 ans = bon investissement
- TRI > 15% = excellent