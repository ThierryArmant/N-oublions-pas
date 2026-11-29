#!/usr/bin/env python3
"""Contrôle du fichier rafles-massacres.json avant toute mise en ligne.

Usage : python3 scripts/verifier-rafles.py
Affiche les ERREURS (à corriger avant de pousser) et les AVERTISSEMENTS (à regarder).
Code de sortie 1 s'il reste au moins une erreur.
"""
import json, re, sys, datetime, collections, pathlib

FICHIER = pathlib.Path(__file__).resolve().parent.parent / "rafles-massacres.json"
TYPES = {"rafle", "massacre", "otages", "represailles", "internement"}
ETATS = {"complet", "partiel", "a-saisir", "aucune-liste"}
erreurs, avertissements = [], []

def err(i, m): erreurs.append(f"[{i}] {m}")
def avert(i, m): avertissements.append(f"[{i}] {m}")

def date_ok(s):
    try:
        return datetime.date.fromisoformat(s)
    except Exception:
        return None

try:
    donnees = json.loads(FICHIER.read_text(encoding="utf-8"))
except Exception as e:
    print(f"ERREUR : le fichier n’est pas un JSON valide : {e}")
    sys.exit(1)

if set(donnees.get("categories", {})) != TYPES:
    err("fichier", "le bloc « categories » doit contenir exactement : " + ", ".join(sorted(TYPES)))
evts = donnees.get("evenements")
if not isinstance(evts, list) or not evts:
    print("ERREUR : « evenements » doit être une liste non vide"); sys.exit(1)

ids = collections.Counter(e.get("id") for e in evts)
for i, n in ids.items():
    if n > 1: err(i, "identifiant en double")

for e in evts:
    i = e.get("id") or "?"
    recense = e.get("niveau") == "recense"
    camp = e.get("type") == "internement"
    if e.get("niveau") not in (None, "recense"): err(i, "niveau : laisser absent (fiche détaillée) ou mettre « recense »")
    obligatoires = ("id", "type", "date", "commune", "departement", "position", "victimes", "nombre", "sources", "annee") if recense else ("id", "type", "titre", "date", "commune", "departement", "position", "victimes", "nombre", "recit", "sources", "etatNoms", "noms", "annee")
    if camp: obligatoires = tuple(c for c in obligatoires if c not in ("etatNoms", "noms"))
    for champ in obligatoires:
        if champ not in e: err(i, f"champ manquant : {champ}")
    if not re.fullmatch(r"[a-z0-9-]+", i): err(i, "l’identifiant ne doit contenir que des minuscules, chiffres et tirets")
    if e.get("type") not in TYPES: err(i, f"type inconnu : {e.get('type')}")
    d = date_ok(e.get("date", ""))
    if not d: err(i, "date absente ou pas au format AAAA-MM-JJ")
    elif not (1940 <= d.year <= 1945): avert(i, f"date hors de la période 1940-1945 : {d}")
    if d and e.get("annee") != d.year: err(i, f"« annee » ({e.get('annee')}) doit valoir l’année de « date » ({d.year})")
    if e.get("dateFin"):
        f = date_ok(e["dateFin"])
        if not f: err(i, "dateFin pas au format AAAA-MM-JJ")
        elif d and f < d: err(i, "dateFin avant date")
    p = e.get("position")
    if not (isinstance(p, list) and len(p) == 2 and all(isinstance(x, (int, float)) for x in p)):
        err(i, "position doit être [latitude, longitude]")
    elif not (41 <= p[0] <= 51.2 and -5.3 <= p[1] <= 9.7):
        err(i, f"position hors de France métropolitaine : {p} (latitude et longitude inversées ?)")
    if camp and e.get("nombre") is None: avert(i, "camp d’internement : nombre d’internés à sourcer")
    elif not isinstance(e.get("nombre"), int) or e.get("nombre", 0) <= 0: err(i, "« nombre » doit être un entier positif")
    if not re.fullmatch(r"\d{2}|2[AB]|97\d", str(e.get("departement", ""))): err(i, "département : deux chiffres, 2A/2B ou 97x")
    rec = e.get("recit", "")
    if not recense and len(rec) < 120: avert(i, "récit très court")
    if len(rec) > 900: avert(i, "récit long (plus de 900 caractères) : rester à 3-6 phrases")
    srcs = e.get("sources") or []
    if not srcs: err(i, "au moins une source est obligatoire")
    for s in srcs:
        if not (isinstance(s, dict) and s.get("titre") and str(s.get("url", "")).startswith("https://")):
            err(i, f"source mal formée (titre + url https) : {s}")
    if srcs and all("wikipedia.org" in s.get("url", "") for s in srcs):
        avert(i, "ne cite que Wikipédia : NON PUBLIÉ sur le site tant qu’une source de référence n’est pas ajoutée")
    elif any("wikipedia.org" in s.get("url", "") for s in srcs):
        avert(i, "cite Wikipédia : cette source n’est pas affichée sur le site ; la retirer une fois la source de référence trouvée")
    if "enfants" in e and not (isinstance(e["enfants"], int) and e["enfants"] > 0): err(i, "« enfants » doit être un entier positif (ou absent)")
    if e.get("enfants") and not e.get("enfantsNote"): avert(i, "« enfants » sans « enfantsNote » : préciser (arrêtés, tués, déportés, sauvés…)")
    ln = e.get("listeNoms")
    if ln is not None and not (isinstance(ln, dict) and ln.get("titre") and str(ln.get("url", "")).startswith("https://")):
        err(i, "listeNoms mal formé (titre + url https, ou null)")
    etat = e.get("etatNoms", "aucune-liste" if (recense or camp) else None)
    if etat not in ETATS: err(i, f"etatNoms inconnu : {etat}")
    noms = e.get("noms") or []
    if etat == "complet" and not noms: err(i, "etatNoms = complet mais aucun nom saisi")
    if etat == "a-saisir" and noms: avert(i, "des noms sont saisis : passer etatNoms à « partiel » ou « complet »")
    if etat in ("complet", "partiel") and not ln: err(i, "noms saisis : indiquer la liste source dans listeNoms")
    if etat == "complet" and len(noms) != e.get("nombre"):
        avert(i, f"liste complète de {len(noms)} noms mais « nombre » vaut {e.get('nombre')} : vérifier ou expliquer l’écart dans « victimes »")
    vus = collections.Counter()
    for n in noms:
        if not (isinstance(n, dict) and n.get("nom") and n.get("prenom") is not None):
            err(i, f"nom mal formé (nom et prenom obligatoires) : {n}"); continue
        if n["nom"] != n["nom"].upper(): avert(i, f"nom de famille à écrire en majuscules : {n['nom']}")
        if "age" in n and n["age"] is not None and not (isinstance(n["age"], int) and 0 <= n["age"] <= 110):
            err(i, f"âge invalide pour {n['nom']} {n['prenom']} : {n['age']}")
        vus[(n["nom"], n["prenom"])] += 1
    for (nom, prenom), k in vus.items():
        if k > 1: avert(i, f"nom saisi {k} fois : {nom} {prenom} (homonymes ? préciser dans « precision »)")

dates = [e.get("date", "") for e in evts]
if dates != sorted(dates): avert("fichier", "les événements ne sont pas triés par date")

for m in erreurs: print("ERREUR        " + m)
for m in avertissements: print("AVERTISSEMENT " + m)
total_noms = sum(len(e.get("noms") or []) for e in evts)
print(f"\n{len(evts)} événements, {total_noms} noms saisis — {len(erreurs)} erreur(s), {len(avertissements)} avertissement(s).")
sys.exit(1 if erreurs else 0)
