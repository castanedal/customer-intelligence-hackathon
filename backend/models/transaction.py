from database import db


class Transaccion(db.Model):
    """One row of clientes_transacciones.csv (a client can have several)."""

    __tablename__ = "transacciones"

    id = db.Column(db.Integer, primary_key=True)
    id_cliente = db.Column(db.Integer, db.ForeignKey("clientes.id_cliente"), nullable=False, index=True)
    presupuesto = db.Column(db.Float, nullable=False)
    tamano_empresa = db.Column(db.String(50), nullable=False)
    industria = db.Column(db.String(100), nullable=False)

    def to_dict(self):
        return {
            "id": self.id,
            "id_cliente": self.id_cliente,
            "presupuesto": self.presupuesto,
            "tamano_empresa": self.tamano_empresa,
            "industria": self.industria,
        }
