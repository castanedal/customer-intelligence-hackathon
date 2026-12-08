"""Load the hackathon CSV files into the application database.

Usage (from the backend/ folder):
    python -m scripts.load_csv            # load, skipping tables that already have rows
    python -m scripts.load_csv --reset    # drop and recreate all tables, then load
    python -m scripts.load_csv --data-dir ../data/raw
"""

import argparse
import os
import sys

import pandas as pd

BACKEND_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
sys.path.insert(0, BACKEND_DIR)

from app import create_app  # noqa: E402
from database import db  # noqa: E402
from models import Cliente, Lead, Transaccion  # noqa: E402

DEFAULT_DATA_DIR = os.path.abspath(os.path.join(BACKEND_DIR, "..", "data", "raw"))

FILES = {
    "leads": "leads_historicos.csv",
    "clientes": "clientes_comportamiento.csv",
    "transacciones": "clientes_transacciones.csv",
}


def read_csv(data_dir, key):
    path = os.path.join(data_dir, FILES[key])
    if not os.path.exists(path):
        raise FileNotFoundError(f"Missing file: {path}")
    df = pd.read_csv(path, encoding="utf-8")
    df.columns = [c.strip() for c in df.columns]
    return df


def to_records(df):
    """Convert a DataFrame to plain Python dicts (no numpy types, NaN -> None)."""
    df = df.astype(object).where(pd.notna(df), None)
    return df.to_dict(orient="records")


def load_table(model, records, label):
    if db.session.query(model).count() > 0:
        print(f"  {label}: table already has rows, skipped (use --reset to reload)")
        return 0
    db.session.bulk_insert_mappings(model, records)
    db.session.commit()
    print(f"  {label}: {len(records)} rows loaded")
    return len(records)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--data-dir", default=DEFAULT_DATA_DIR)
    parser.add_argument("--reset", action="store_true", help="drop and recreate all tables first")
    args = parser.parse_args()

    app = create_app()
    with app.app_context():
        if args.reset:
            db.drop_all()
            db.create_all()
            print("Tables recreated.")

        print(f"Database: {app.config['SQLALCHEMY_DATABASE_URI']}")
        print(f"Data dir: {args.data_dir}")

        leads = read_csv(args.data_dir, "leads")
        clientes = read_csv(args.data_dir, "clientes")
        transacciones = read_csv(args.data_dir, "transacciones").rename(
            columns={"tamaño_empresa": "tamano_empresa"}
        )

        load_table(Lead, to_records(leads), "leads")
        load_table(Cliente, to_records(clientes), "clientes")
        load_table(Transaccion, to_records(transacciones), "transacciones")
    print("Done.")


if __name__ == "__main__":
    main()
