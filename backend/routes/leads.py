from flask import Blueprint, request, jsonify
from sqlalchemy import text

from database import db
from models.lead import Lead

leads_bp = Blueprint('leads', __name__)

@leads_bp.route('/leads', methods=['GET'])
def get_leads():
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        
        leads = Lead.query.paginate(
            page=page, 
            per_page=per_page, 
            error_out=False
        )
        
        return jsonify({
            'leads': [lead.to_dict() for lead in leads.items],
            'total': leads.total,
            'pages': leads.pages,
            'current_page': page
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@leads_bp.route('/leads/<string:lead_id>', methods=['GET'])
def get_lead(lead_id):
    try:
        lead = Lead.query.filter_by(lead_id=lead_id).first()
        if not lead:
            return jsonify({'error': 'Lead not found'}), 404
        
        return jsonify(lead.to_dict()), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@leads_bp.route('/leads', methods=['POST'])
def create_lead():
    try:
        data = request.get_json()
        
        # Reject duplicated lead_id
        existing_lead = Lead.query.filter_by(lead_id=data.get('lead_id')).first()
        if existing_lead:
            return jsonify({'error': 'lead_id already exists'}), 400
        
        lead = Lead(
            lead_id=data.get('lead_id'),
            fecha_lead=data.get('fecha_lead'),
            industria=data.get('industria'),
            programa_producto_interes=data.get('programa_producto_interes'),
            tipo_campana=data.get('tipo_campana'),
            fuente_meta=data.get('fuente_meta'),
            dispositivo=data.get('dispositivo'),
            hora_generacion=data.get('hora_generacion'),
            cargo_lead=data.get('cargo_lead'),
            empresa_lead=data.get('empresa_lead'),
            ciudad=data.get('ciudad'),
            urgencia_compra=data.get('urgencia_compra'),
            interaccion_previa=data.get('interaccion_previa'),
            horas_hasta_contacto=data.get('horas_hasta_contacto'),
            lead_respondio=data.get('lead_respondio'),
            intentos_contacto=data.get('intentos_contacto'),
            observacion_asesor=data.get('observacion_asesor'),
            status=data.get('status'),
            compro=data.get('compro')
        )
        
        db.session.add(lead)
        db.session.commit()
        
        return jsonify({
            'message': 'Lead created successfully',
            'lead': lead.to_dict()
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@leads_bp.route('/leads/<string:lead_id>', methods=['PUT'])
def update_lead(lead_id):
    try:
        lead = Lead.query.filter_by(lead_id=lead_id).first()
        if not lead:
            return jsonify({'error': 'Lead not found'}), 404
        
        data = request.get_json()
        
        # Update only the fields present in the payload
        fields = [
            'fecha_lead', 'industria', 'programa_producto_interes', 'tipo_campana',
            'fuente_meta', 'dispositivo', 'hora_generacion', 'cargo_lead',
            'empresa_lead', 'ciudad', 'urgencia_compra', 'interaccion_previa',
            'horas_hasta_contacto', 'lead_respondio', 'intentos_contacto',
            'observacion_asesor', 'status', 'compro'
        ]
        
        for field in fields:
            if field in data:
                setattr(lead, field, data[field])
        
        db.session.commit()
        
        return jsonify({
            'message': 'Lead updated successfully',
            'lead': lead.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@leads_bp.route('/leads/<string:lead_id>', methods=['DELETE'])
def delete_lead(lead_id):
    try:
        lead = Lead.query.filter_by(lead_id=lead_id).first()
        if not lead:
            return jsonify({'error': 'Lead not found'}), 404
        
        db.session.delete(lead)
        db.session.commit()
        
        return jsonify({'message': 'Lead deleted successfully'}), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@leads_bp.route('/leads/stats/industria', methods=['GET'])
def get_industry_stats():
    try:
        stats = db.session.execute(text("""
            SELECT industria, COUNT(*) AS total 
            FROM leads 
            GROUP BY industria
        """))
        
        return jsonify({
            'stats': [{'industria': row.industria, 'count': row.total} for row in stats]
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@leads_bp.route('/leads/stats/ciudad', methods=['GET'])
def get_city_stats():
    try:
        stats = db.session.execute(text("""
            SELECT ciudad, COUNT(*) AS total 
            FROM leads 
            GROUP BY ciudad
        """))
        
        return jsonify({
            'stats': [{'ciudad': row.ciudad, 'count': row.total} for row in stats]
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500