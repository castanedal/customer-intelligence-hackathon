from database import db
from datetime import datetime, timezone


def _utcnow():
    return datetime.now(timezone.utc)

class Lead(db.Model):
    __tablename__ = 'leads'
    
    id = db.Column(db.Integer, primary_key=True)
    lead_id = db.Column(db.String(20), unique=True, nullable=False)
    fecha_lead = db.Column(db.String(20), nullable=False)
    industria = db.Column(db.String(100), nullable=False)
    programa_producto_interes = db.Column(db.String(200), nullable=False)
    tipo_campana = db.Column(db.String(50), nullable=False)
    fuente_meta = db.Column(db.String(100), nullable=False)
    dispositivo = db.Column(db.String(50), nullable=False)
    hora_generacion = db.Column(db.String(50), nullable=False)
    cargo_lead = db.Column(db.String(100), nullable=False)
    empresa_lead = db.Column(db.String(150), nullable=False)
    ciudad = db.Column(db.String(100), nullable=False)
    urgencia_compra = db.Column(db.Integer, nullable=False)
    interaccion_previa = db.Column(db.String(10), nullable=False)
    horas_hasta_contacto = db.Column(db.Integer, nullable=False)
    lead_respondio = db.Column(db.String(20), nullable=False)
    intentos_contacto = db.Column(db.Integer, nullable=False)
    observacion_asesor = db.Column(db.Text)
    status = db.Column(db.String(10), nullable=False)
    compro = db.Column(db.String(10), nullable=False)
    created_at = db.Column(db.DateTime, default=_utcnow)
    updated_at = db.Column(db.DateTime, default=_utcnow, onupdate=_utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'lead_id': self.lead_id,
            'fecha_lead': self.fecha_lead,
            'industria': self.industria,
            'programa_producto_interes': self.programa_producto_interes,
            'tipo_campana': self.tipo_campana,
            'fuente_meta': self.fuente_meta,
            'dispositivo': self.dispositivo,
            'hora_generacion': self.hora_generacion,
            'cargo_lead': self.cargo_lead,
            'empresa_lead': self.empresa_lead,
            'ciudad': self.ciudad,
            'urgencia_compra': self.urgencia_compra,
            'interaccion_previa': self.interaccion_previa,
            'horas_hasta_contacto': self.horas_hasta_contacto,
            'lead_respondio': self.lead_respondio,
            'intentos_contacto': self.intentos_contacto,
            'observacion_asesor': self.observacion_asesor,
            'status': self.status,
            'compro': self.compro,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }