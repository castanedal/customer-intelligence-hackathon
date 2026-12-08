from database import db
from datetime import datetime, timezone


def _utcnow():
    return datetime.now(timezone.utc)

class Cliente(db.Model):
    __tablename__ = 'clientes'
    
    id = db.Column(db.Integer, primary_key=True)
    id_cliente = db.Column(db.Integer, unique=True, nullable=False)
    frecuencia_compra = db.Column(db.Integer, nullable=False)
    engagement = db.Column(db.Float, nullable=False)
    valor_historico = db.Column(db.Float, nullable=False)
    satisfaccion = db.Column(db.Integer, nullable=False)
    categoria_cliente = db.Column(db.String(50), nullable=False)
    dias_desde_ultima_compra = db.Column(db.Integer, nullable=False)
    canal_preferido = db.Column(db.String(50), nullable=False)
    created_at = db.Column(db.DateTime, default=_utcnow)
    updated_at = db.Column(db.DateTime, default=_utcnow, onupdate=_utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'id_cliente': self.id_cliente,
            'frecuencia_compra': self.frecuencia_compra,
            'engagement': self.engagement,
            'valor_historico': self.valor_historico,
            'satisfaccion': self.satisfaccion,
            'categoria_cliente': self.categoria_cliente,
            'dias_desde_ultima_compra': self.dias_desde_ultima_compra,
            'canal_preferido': self.canal_preferido,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }

    def __repr__(self):
        return f'<Cliente {self.id_cliente} - {self.categoria_cliente}>'