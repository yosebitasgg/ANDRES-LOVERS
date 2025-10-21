# reporte_fichas_console.py
# Uso:
#   python reporte_fichas_console.py
#   python reporte_fichas_console.py --base "C:/ruta/a/ANDRES-LOVERS"
#
# Estructura esperada (por defecto):
# <BASE>/
#   data/
#     datos_grasas_Tec.csv         (opcional)
#     fichas/
#       *.csv
#       variables/
#         *_variables_detectadas.csv

from pathlib import Path
import sys
import csv
import argparse
from typing import List, Dict
import pandas as pd

# ----------------- CLI -----------------
parser = argparse.ArgumentParser(description="Reporte en consola de CSVs de fichas")
parser.add_argument("--base", type=str, default=None,
                    help="Ruta a la carpeta BASE (la que contiene 'data/'). Si no se da, usa la carpeta del script.")
args = parser.parse_args()

# Base: carpeta del script (por defecto)
SCRIPT_DIR = Path(__file__).resolve().parent
BASE = Path(args.base).resolve() if args.base else SCRIPT_DIR
DATA = BASE / "data"
FICHAS_DIR = DATA / "fichas"
VAR_DIR = FICHAS_DIR / "variables"
REF_CSV = DATA / "datos_grasas_Tec.csv"   # opcional

# --------------- Utils -----------------
def load_ref_header(path: Path) -> List[str]:
    if not path.exists():
        return []
    for enc in ("utf-8-sig", "utf-8", "latin-1", "cp1252"):
        try:
            with open(path, "r", encoding=enc, newline="") as f:
                reader = csv.reader(f)
                header = next(reader, [])
                return [h.strip() for h in header if h is not None]
        except Exception:
            continue
    return []

def read_csv_any_enc(p: Path) -> pd.DataFrame:
    for enc in ("utf-8", "utf-8-sig", "latin-1", "cp1252"):
        try:
            return pd.read_csv(p, encoding=enc)
        except UnicodeDecodeError:
            continue
    return pd.read_csv(p)

def print_rule(char="─", width=100):
    print(char * width)

def df_to_console(df: pd.DataFrame, max_rows=30, max_cols=30):
    with pd.option_context(
        "display.max_rows", max_rows,
        "display.max_columns", max_cols,
        "display.width", 120,
        "display.colheader_justify", "left",
        "display.max_colwidth", 120
    ):
        print(df.to_string(index=False))

# -------------- Rutas ------------------
print_rule("=")
print("RUTAS UTILIZADAS")
print_rule("-")
print(f"Script dir          : {SCRIPT_DIR}")
print(f"Base dir            : {BASE}")
print(f"Data dir            : {DATA} {'[OK]' if DATA.exists() else '[NO ENCONTRADO]'}")
print(f"Fichas dir          : {FICHAS_DIR} {'[OK]' if FICHAS_DIR.exists() else '[NO ENCONTRADO]'}")
print(f"Variables (pares)   : {VAR_DIR} (no se cargan en este reporte)")
print(f"CSV referencia (opt): {REF_CSV} {'[OK]' if REF_CSV.exists() else '[NO ENCONTRADO]'}")
print_rule("=")

if not FICHAS_DIR.exists():
    sys.exit(f"[ERROR] No existe la carpeta {FICHAS_DIR}. "
             f"Coloca el script dentro de la carpeta ANDRES-LOVERS o pasa --base a la carpeta ANDRES-LOVERS.")

# -------------- Carga ------------------
csv_files = sorted([p for p in FICHAS_DIR.glob("*.csv")])
if not csv_files:
    sys.exit(f"[ERROR] No se encontraron CSV en {FICHAS_DIR}")

print("CSV ENCONTRADOS EN fichas/:")
for p in csv_files:
    print(f"  - {p.name}")
print_rule("=")

ref_cols = load_ref_header(REF_CSV) if REF_CSV.exists() else []

dfs: Dict[str, pd.DataFrame] = {}
for p in csv_files:
    try:
        df = read_csv_any_enc(p)
    except Exception as e:
        print(f"[WARN] No pude leer {p.name}: {e}")
        continue
    dfs[p.name] = df

# --- Resumen por archivo ---
for name, df in dfs.items():
    print_rule()
    print(f"ARCHIVO: {name}")
    print_rule()
    print(f"Filas: {len(df):,} | Columnas: {len(df.columns):,}")
    print("\nColumnas:")
    print(", ".join(map(str, df.columns.tolist())) or "(sin columnas)")

    print("\nTipos de datos:")
    dtypes_df = pd.DataFrame({
        "columna": df.columns,
        "dtype": [str(t) for t in df.dtypes.values]
    })
    df_to_console(dtypes_df)

    print("\nNo-nulos y % completitud:")
    nn = df.notna().sum()
    total = len(df) if len(df) else 1
    compl = (nn / total * 100.0).round(2)
    nn_df = pd.DataFrame({
        "columna": df.columns,
        "non_null": nn.values,
        "rows": [len(df)] * len(df.columns),
        "completeness_%": compl.values
    })
    df_to_console(nn_df.sort_values("columna"))

# --- Unión de columnas & cobertura ---
print_rule("=")
print("UNIÓN DE COLUMNAS (todas las fichas) Y COBERTURA")
print_rule("-")
all_columns = []
for fname, df in dfs.items():
    for c in df.columns:
        all_columns.append((c, fname))
columns_by_file = pd.DataFrame(all_columns, columns=["columna", "archivo"])
col_freq = (columns_by_file.groupby("columna")["archivo"]
            .nunique().rename("archivos_con_columna").reset_index())
col_freq["total_archivos"] = len(dfs)
col_freq["cobertura_%"] = (col_freq["archivos_con_columna"] / col_freq["total_archivos"] * 100.0).round(2)
col_freq = col_freq.sort_values(["archivos_con_columna", "columna"], ascending=[False, True]).reset_index(drop=True)
df_to_console(col_freq)

# --- Matriz de presencia 1/0 (preview) ---
print_rule("=")
print("MATRIZ DE PRESENCIA (archivos × columnas) 1/0")
print_rule("-")
presence = (columns_by_file.assign(val=1)
            .pivot_table(index="archivo", columns="columna", values="val", fill_value=0, aggfunc="max"))
presence_preview = presence.iloc[:, :min(presence.shape[1], 50)]
print(f"[Vista previa] {presence_preview.shape[0]} archivos × {presence_preview.shape[1]} columnas (de {presence.shape[1]} totales)")
df_to_console(presence_preview.reset_index())

# --- Overlap con referencia ---
print_rule("=")
print("COMPARACIÓN vs columnas de referencia (si existe datos_grasas_Tec.csv)")
print_rule("-")
if ref_cols:
    union_cols = set(columns_by_file["columna"].unique())
    overlap = sorted(union_cols.intersection(set(ref_cols)))
    not_in_ref = sorted(union_cols.difference(set(ref_cols)))
    ref_only = sorted(set(ref_cols).difference(union_cols))

    print(f"Columnas en común con referencia ({len(overlap)}):")
    print(", ".join(overlap) if overlap else "(ninguna)")
    print_rule("-")
    print(f"Columnas que aparecen en fichas pero NO en referencia ({len(not_in_ref)}):")
    print(", ".join(not_in_ref) if not_in_ref else "(ninguna)")
    print_rule("-")
    print(f"Columnas SOLO en referencia ({len(ref_only)}):")
    print(", ".join(ref_only) if ref_only else "(ninguna)")
else:
    print("No se encontró/leyó CSV de referencia; se omite esta sección.")

print_rule("=")
print("FIN DEL REPORTE")
print_rule("=")
