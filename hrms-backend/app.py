import datetime
from flask import Flask, jsonify, request
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)

# --- CONFIGURATION ---
app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://root:root@localhost:3306/hrms_db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = 'ton-super-secret-key-123456'
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = datetime.timedelta(hours=3)

db = SQLAlchemy(app)
jwt = JWTManager(app)

CORS(app, resources={r"/api/*": {"origins": ["http://localhost:4200"]}})

# --- MODÈLES ---
class Role:
    ADMIN = 'Administrateur'
    RH = 'Responsable RH'

class Utilisateur(db.Model):
    __tablename__ = 'utilisateurs'
    id = db.Column(db.Integer, primary_key=True)
    nom = db.Column(db.String(50), nullable=False)
    prenom = db.Column(db.String(50), nullable=False)
    email = db.Column(db.String(100), unique=True, nullable=False)
    mot_de_passe = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(50), nullable=False, default=Role.RH)
    actif = db.Column(db.Boolean, default=True)

class Employe(db.Model):
    __tablename__ = 'employes'
    matricule = db.Column(db.String(50), primary_key=True)
    nom = db.Column(db.String(50), nullable=False)
    prenom = db.Column(db.String(50), nullable=False)
    email = db.Column(db.String(100))
    telephone = db.Column(db.String(20))
    
    def to_dict(self):
        return {"matricule": self.matricule, "nom": self.nom, "prenom": self.prenom, "email": self.email}

class Contrat(db.Model):
    __tablename__ = 'contrats'
    id = db.Column(db.Integer, primary_key=True)
    type = db.Column(db.String(50))
    salaire = db.Column(db.Float)
    employe_matricule = db.Column(db.String(50), db.ForeignKey('employes.matricule'))

class Conge(db.Model):
    __tablename__ = 'conges'
    id = db.Column(db.Integer, primary_key=True)
    type = db.Column(db.String(50))
    date_debut = db.Column(db.String(20))
    date_fin = db.Column(db.String(20))
    duree = db.Column(db.Integer)
    statut = db.Column(db.String(50), default="En attente")
    employe_matricule = db.Column(db.String(50), db.ForeignKey('employes.matricule'))

class Absence(db.Model):
    __tablename__ = 'absences'
    id = db.Column(db.Integer, primary_key=True)
    date = db.Column(db.String(20))
    motif = db.Column(db.String(255))
    employe_matricule = db.Column(db.String(50), db.ForeignKey('employes.matricule'))

# --- ROUTES EMPLOYES ---
@app.route('/api/employes', methods=['GET', 'POST'])
@jwt_required()
def handle_employes():
    if request.method == 'GET':
        query = request.args.get('search', '')
        employes = Employe.query.filter(Employe.nom.contains(query) | Employe.matricule.contains(query)).all()
        return jsonify([e.to_dict() for e in employes]), 200
    
    if request.method == 'POST':
        data = request.json
        new_emp = Employe(matricule=data['matricule'], nom=data['nom'], prenom=data['prenom'], email=data.get('email'))
        db.session.add(new_emp)
        db.session.commit()
        return jsonify({"message": "Employé créé"}), 201

@app.route('/api/employes/<matricule>', methods=['PUT', 'DELETE'])
@jwt_required()
def modify_employe(matricule):
    emp = Employe.query.get_or_404(matricule)
    if request.method == 'DELETE':
        db.session.delete(emp)
        db.session.commit()
        return jsonify({"message": "Supprimé"}), 200
    
    if request.method == 'PUT':
        data = request.json
        emp.nom = data.get('nom', emp.nom)
        emp.prenom = data.get('prenom', emp.prenom)
        db.session.commit()
        return jsonify({"message": "Mis à jour"}), 200

# --- ROUTES CONGÉS ---
@app.route('/api/conges', methods=['GET', 'POST'])
@jwt_required()
def manage_conges():
    if request.method == 'GET':
        conges = Conge.query.all()
        return jsonify([{"id": c.id, "type": c.type, "statut": c.statut, "matricule": c.employe_matricule} for c in conges]), 200
    if request.method == 'POST':
        data = request.json
        nouveau_conge = Conge(type=data['type'], date_debut=data['date_debut'], date_fin=data['date_fin'], 
                              duree=data['duree'], statut="En attente", employe_matricule=data['matricule'])
        db.session.add(nouveau_conge)
        db.session.commit()
        return jsonify({"message": "Demande enregistrée"}), 201

# --- ROUTES ABSENCES ---
@app.route('/api/absences', methods=['GET', 'POST'])
@jwt_required()
def manage_absences():
    if request.method == 'POST':
        data = request.json
        new_absence = Absence(
            date=data.get('date'),
            motif=data.get('motif'),
            employe_matricule=data.get('employe_matricule')
        )
        db.session.add(new_absence)
        db.session.commit()
        return jsonify({"message": "Absence enregistrée"}), 201
    
    absences_list = Absence.query.all()
    result = [{"id": a.id, "date": a.date, "motif": a.motif, "matricule": a.employe_matricule} for a in absences_list]
    return jsonify(result), 200

# --- ROUTES CONTRATS ---
@app.route('/api/contrats', methods=['GET', 'POST'])
@jwt_required()
def manage_contrats():
    if request.method == 'GET':
        contrats = Contrat.query.all()
        return jsonify([{"id": c.id, "type": c.type, "salaire": c.salaire, "matricule": c.employe_matricule} for c in contrats]), 200
    if request.method == 'POST':
        data = request.json
        nouveau_contrat = Contrat(type=data['type'], salaire=data['salaire'], employe_matricule=data['matricule'])
        db.session.add(nouveau_contrat)
        db.session.commit()
        return jsonify({"message": "Contrat enregistré"}), 201

# --- AUTH ---
@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.json
    user = Utilisateur.query.filter_by(email=data.get('email')).first()
    if not user or not check_password_hash(user.mot_de_passe, data.get('password')):
        return jsonify({"message": "Identifiants invalides !"}), 401
    token = create_access_token(identity=user.email)
    return jsonify({"token": token, "role": user.role, "nom": user.nom, "prenom": user.prenom}), 200

@jwt.additional_claims_loader
def add_claims_to_access_token(identity):
    user = Utilisateur.query.filter_by(email=identity).first()
    return {"role": user.role} if user else {"role": None}

# --- INITIALISATION ---
with app.app_context():
    db.create_all()
    if not Utilisateur.query.filter_by(email="rh@hrms.com").first():
        db.session.add(Utilisateur(nom="Benjelloun", prenom="Sarah", email="rh@hrms.com", 
                                   mot_de_passe=generate_password_hash("rh123"), role=Role.RH))
        db.session.commit()

if __name__ == '__main__':
    app.run(port=5000, debug=True)