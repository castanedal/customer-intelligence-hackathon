from flask import Blueprint, request, jsonify
from sqlalchemy import text

from database import db
from models.client import Cliente

customers_bp = Blueprint('customers', __name__)

@customers_bp.route('/customers', methods=['GET'])
def get_customers():
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        categoria = request.args.get('categoria')
        canal = request.args.get('canal')
        
        query = Cliente.query
        
        if categoria:
            query = query.filter_by(categoria_cliente=categoria)
        if canal:
            query = query.filter_by(canal_preferido=canal)
            
        customers = query.paginate(
            page=page, 
            per_page=per_page, 
            error_out=False
        )
        
        return jsonify({
            'customers': [cliente.to_dict() for cliente in customers.items],
            'total': customers.total,
            'pages': customers.pages,
            'current_page': page
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@customers_bp.route('/customers/<int:id_cliente>', methods=['GET'])
def get_cliente(id_cliente):
    try:
        cliente = Cliente.query.filter_by(id_cliente=id_cliente).first()
        if not cliente:
            return jsonify({'error': 'Customer not found'}), 404
        
        return jsonify(cliente.to_dict()), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@customers_bp.route('/customers', methods=['POST'])
def create_cliente():
    try:
        data = request.get_json()
        
        # Reject duplicated id_cliente
        existing_cliente = Cliente.query.filter_by(id_cliente=data.get('id_cliente')).first()
        if existing_cliente:
            return jsonify({'error': 'id_cliente already exists'}), 400
        
        cliente = Cliente(
            id_cliente=data.get('id_cliente'),
            frecuencia_compra=data.get('frecuencia_compra'),
            engagement=data.get('engagement'),
            valor_historico=data.get('valor_historico'),
            satisfaccion=data.get('satisfaccion'),
            categoria_cliente=data.get('categoria_cliente'),
            dias_desde_ultima_compra=data.get('dias_desde_ultima_compra'),
            canal_preferido=data.get('canal_preferido')
        )
        
        db.session.add(cliente)
        db.session.commit()
        
        return jsonify({
            'message': 'Customer created successfully',
            'cliente': cliente.to_dict()
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@customers_bp.route('/customers/<int:id_cliente>', methods=['PUT'])
def update_cliente(id_cliente):
    try:
        cliente = Cliente.query.filter_by(id_cliente=id_cliente).first()
        if not cliente:
            return jsonify({'error': 'Customer not found'}), 404
        
        data = request.get_json()
        
        # Update only the fields present in the payload
        fields = [
            'frecuencia_compra', 'engagement', 'valor_historico', 'satisfaccion',
            'categoria_cliente', 'dias_desde_ultima_compra', 'canal_preferido'
        ]
        
        for field in fields:
            if field in data:
                setattr(cliente, field, data[field])
        
        db.session.commit()
        
        return jsonify({
            'message': 'Customer updated successfully',
            'cliente': cliente.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@customers_bp.route('/customers/<int:id_cliente>', methods=['DELETE'])
def delete_cliente(id_cliente):
    try:
        cliente = Cliente.query.filter_by(id_cliente=id_cliente).first()
        if not cliente:
            return jsonify({'error': 'Customer not found'}), 404
        
        db.session.delete(cliente)
        db.session.commit()
        
        return jsonify({'message': 'Customer deleted successfully'}), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@customers_bp.route('/customers/stats/categorias', methods=['GET'])
def get_categories_stats():
    try:
        stats = db.session.execute(text("""
            SELECT categoria_cliente, COUNT(*) AS total, 
                   AVG(engagement) as avg_engagement,
                   AVG(valor_historico) as avg_valor
            FROM clientes 
            GROUP BY categoria_cliente
        """))
        
        return jsonify({
            'stats': [{
                'categoria': row.categoria_cliente,
                'count': row.total,
                'avg_engagement': float(row.avg_engagement) if row.avg_engagement else 0,
                'avg_valor': float(row.avg_valor) if row.avg_valor else 0
            } for row in stats]
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@customers_bp.route('/customers/stats/canales', methods=['GET'])
def get_channels_stats():
    try:
        stats = db.session.execute(text("""
            SELECT canal_preferido, COUNT(*) AS total,
                   AVG(satisfaccion) as avg_satisfaccion
            FROM clientes 
            GROUP BY canal_preferido
        """))
        
        return jsonify({
            'stats': [{
                'canal': row.canal_preferido,
                'count': row.total,
                'avg_satisfaccion': float(row.avg_satisfaccion) if row.avg_satisfaccion else 0
            } for row in stats]
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500