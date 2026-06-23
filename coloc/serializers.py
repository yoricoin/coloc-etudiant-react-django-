from rest_framework import serializers
from .models import CustomUser, Annonce, AnnonceImage, ChatbotConversation, Favoris, DemandeColocation, Notification, ContactMessage

class CustomUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomUser
        fields = [
            'id', 'username', 'first_name', 'last_name', 'email', 
            'ville', 'profession', 'date_naissance', 'telephone', 
            'ecole', 'role', 'statut', 'date_joined', 'last_login'
        ]
        read_only_fields = ['role']

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = CustomUser
        fields = [
            'username', 'password', 'first_name', 'last_name', 'email',
            'ville', 'profession', 'date_naissance', 'telephone', 'ecole', 'statut'
        ]

    def create(self, validated_data):
        user = CustomUser.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', ''),
            ville=validated_data.get('ville', ''),
            profession=validated_data.get('profession', ''),
            date_naissance=validated_data.get('date_naissance', None),
            telephone=validated_data.get('telephone', ''),
            ecole=validated_data.get('ecole', ''),
            statut=validated_data.get('statut', 'Etudiant')
        )
        user.set_password(validated_data['password'])
        user.save()
        return user

class AnnonceImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = AnnonceImage
        fields = ['id', 'image']

class AnnonceSerializer(serializers.ModelSerializer):
    images = AnnonceImageSerializer(many=True, read_only=True)
    user = CustomUserSerializer(read_only=True)
    is_favori = serializers.SerializerMethodField()

    class Meta:
        model = Annonce
        fields = [
            'id', 'user', 'titre', 'description', 'date_publication', 'prix', 
            'adresse', 'parking', 'animaux', 'fumeur', 'wifi', 'chambre', 
            'chambre_initiale', 'etage', 'date_disponibilite', 'latitude', 
            'longitude', 'disponibilite', 'surface', 'images', 'is_favori'
        ]

    def get_is_favori(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return Favoris.objects.filter(user=request.user, annonce=obj).exists()
        return False

class DemandeColocationSerializer(serializers.ModelSerializer):
    demandeur = CustomUserSerializer(read_only=True)
    annonce_detail = AnnonceSerializer(source='annonce', read_only=True)

    class Meta:
        model = DemandeColocation
        fields = ['id', 'demandeur', 'annonce', 'annonce_detail', 'date_demande', 'statut']

class NotificationSerializer(serializers.ModelSerializer):
    demande_detail = DemandeColocationSerializer(source='demande', read_only=True)

    class Meta:
        model = Notification
        fields = ['id', 'destinataire', 'message', 'date', 'lu', 'demande', 'demande_detail']

class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['id', 'nom', 'email', 'message', 'date_envoye', 'lu']
