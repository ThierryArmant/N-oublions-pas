#!/usr/bin/env python3
"""Contrôle de trains-deportation.json avant mise en ligne. Usage : python3 scripts/verifier-trains.py"""
import json, re, sys, datetime, collections, pathlib
F = pathlib.Path(__file__).resolve().parent.parent / "trains-deportation.json"
E, A = [], []
def err(i, m): E.append(f"[{i}] {m}")
def av(i, m): A.append(f"[{i}] {m}")
def dt(s):
    try: return datetime.date.fromisoformat(s)
    except Exception: return None
try: d = json.loads(F.read_text(encoding="utf-8"))
except Exception as e: print("ERREUR : JSON invalide :", e); sys.exit(1)
camps = {c["id"]: c for c in d.get("camps", [])}
types = d.get("types", {})
for c in camps.values():
    for k in ("nom", "position", "type", "lieu", "ouverture", "liberation", "description", "source"):
        if k not in c: err(c["id"], f"camp : champ manquant {k}")
    if c.get("type") not in types: err(c["id"], "camp : type inconnu")
fam = set(d.get("familles", {}))
rafles = set()
try: rafles = {e["id"] for e in json.loads((F.parent / "rafles-massacres.json").read_text(encoding="utf-8"))["evenements"]}
except Exception: pass
ids = collections.Counter(t.get("id") for t in d.get("trains", []))
for i, n in ids.items():
    if n > 1: err(i, "identifiant en double")
for t in d.get("trains", []):
    i = t.get("id", "?")
    for k in ("id", "famille", "numero", "dateDepart", "depart", "destinations", "deportes", "etapes", "trajet", "recit", "sources"):
        if k not in t: err(i, f"champ manquant : {k}")
    if not re.fullmatch(r"[a-z0-9-]+", i): err(i, "identifiant : minuscules, chiffres, tirets")
    if t.get("famille") not in fam: err(i, "famille inconnue")
    d0 = dt(t.get("dateDepart", ""))
    if not d0: err(i, "dateDepart absente ou mal formée")
    if t.get("dateArrivee"):
        d1 = dt(t["dateArrivee"])
        if not d1: err(i, "dateArrivee mal formée")
        elif d0 and d1 < d0: err(i, "arrivée avant le départ")
    for c in t.get("destinations", []):
        if c not in camps: err(i, f"destination inconnue : {c} (demander l’ajout du camp au poste B)")
    if not isinstance(t.get("deportes"), int) or t["deportes"] <= 0: err(i, "deportes : entier positif")
    for k in ("survivants", "enfants"):
        v = t.get(k)
        if v is not None and not (isinstance(v, int) and v >= 0): err(i, f"{k} : entier ou null")
        if isinstance(v, int) and isinstance(t.get("deportes"), int) and v > t["deportes"]: err(i, f"{k} supérieur au nombre de déportés")
    et = t.get("etapes") or []
    if len(et) < 2: err(i, "au moins deux étapes (départ et arrivée)")
    prev = None
    for e in et:
        p = e.get("position")
        if not (isinstance(p, list) and len(p) == 2 and 35 <= p[0] <= 62 and -6 <= p[1] <= 30):
            err(i, f"position d’étape hors d’Europe ou mal formée : {e.get('lieu')} {p}")
        if e.get("date"):
            de = dt(e["date"])
            if not de: err(i, f"date d’étape mal formée : {e.get('lieu')}")
            elif prev and de < prev: err(i, f"étapes dans le désordre : {e.get('lieu')}")
            elif de: prev = de
    if t.get("trajet") not in ("atteste", "indicatif"): err(i, "trajet : atteste ou indicatif")
    if t.get("trajet") == "atteste" and len(et) < 3: av(i, "trajet attesté avec seulement deux étapes")
    srcs = t.get("sources") or []
    if not srcs: err(i, "au moins une source")
    for s in srcs:
        if not (s.get("titre") and str(s.get("url", "")).startswith("https://")): err(i, f"source mal formée : {s}")
    if srcs and all("wikipedia.org" in s.get("url", "") for s in srcs): err(i, "Wikipédia n’est pas une source : le train ne sera pas affiché")
    for l in t.get("liens", []):
        if rafles and l not in rafles: err(i, f"lien vers une fiche de rafle inconnue : {l}")
    if re.search(r"camps? d.extermination", t.get("recit", ""), re.I): err(i, "vocabulaire : écrire « centre de mise à mort »")
    if len(t.get("recit", "")) < 100: av(i, "récit très court")
ds = [t.get("dateDepart", "") for t in d.get("trains", [])]
if ds != sorted(ds): av("fichier", "trains non triés par date de départ")
for m in E: print("ERREUR        " + m)
for m in A: print("AVERTISSEMENT " + m)
print(f"\n{len(d.get('trains', []))} trains, {len(camps)} camps — {len(E)} erreur(s), {len(A)} avertissement(s).")
sys.exit(1 if E else 0)
