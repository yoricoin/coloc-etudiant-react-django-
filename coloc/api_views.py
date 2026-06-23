from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth import authenticate, login, logout
from django.shortcuts import get_object_or_404
from django.db.models import Q
from django.views.decorators.csrf import ensure_csrf_cookie
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt

from .models import CustomUser, Annonce, AnnonceImage, Favoris, DemandeColocation, Notification, ContactMessage
from .serializers import (
    CustomUserSerializer, RegisterSerializer, AnnonceSerializer,
    DemandeColocationSerializer, NotificationSerializer, ContactMessageSerializer
)

# ----------------- AUTHENTICATION -----------------

@api_view(['GET'])
@permission_classes([AllowAny])
@ensure_csrf_cookie
def api_csrf_token(request):
    """Retrieve CSRF token in cookie."""
    return Response({"detail": "CSRF cookie set"})

@api_view(['GET'])
@permission_classes([AllowAny])
def api_user_status(request):
    """Get current authentication status and user details."""
    if request.user.is_authenticated:
        serializer = CustomUserSerializer(request.user)
        return Response({"authenticated": True, "user": serializer.data})
    return Response({"authenticated": False, "user": None})

@csrf_exempt
@api_view(['POST'])
@permission_classes([AllowAny])
def api_login(request):
    """Authenticate and log in user."""
    username = request.data.get('username')
    password = request.data.get('password')
    user = authenticate(request, username=username, password=password)
    if user is not None:
        login(request, user)
        serializer = CustomUserSerializer(user)
        return Response({"authenticated": True, "user": serializer.data, "detail": "Connexion réussie."})
    return Response({"detail": "Nom d'utilisateur ou mot de passe incorrect."}, status=status.HTTP_400_BAD_REQUEST)

@csrf_exempt
@api_view(['POST'])
@permission_classes([AllowAny])
def api_register(request):
    """Register a new user."""
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        return Response({"detail": "Inscription réussie !", "user": CustomUserSerializer(user).data}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def api_logout(request):
    """Log out user."""
    logout(request)
    return Response({"detail": "Déconnexion réussie."})

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def api_profile_update(request):
    """Update user profile info (excluding password)."""
    user = request.user
    serializer = CustomUserSerializer(user, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response({"detail": "Profil mis à jour avec succès !", "user": serializer.data})
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def api_change_password(request):
    """Change user password."""
    user = request.user
    old_password = request.data.get('old_password')
    new_password = request.data.get('new_password')
    
    if not user.check_password(old_password):
        return Response({"detail": "Ancien mot de passe incorrect."}, status=status.HTTP_400_BAD_REQUEST)
        
    user.set_password(new_password)
    user.save()
    # Log user back in to keep session active
    login(request, user)
    return Response({"detail": "Votre mot de passe a été modifié avec succès !"})


# ----------------- ANNONCES -----------------

@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def api_annonces(request):
    """List all annonces (GET) or create a new one (POST)."""
    if request.method == 'GET':
        # Apply filters if query params exist
        prix_min = request.query_params.get('prix_min')
        prix_max = request.query_params.get('prix_max')
        surface_min = request.query_params.get('surface_min')
        chambre = request.query_params.get('chambre')
        fumeur = request.query_params.get('fumeur')
        animaux = request.query_params.get('animaux')
        wifi = request.query_params.get('wifi')
        parking = request.query_params.get('parking')
        search = request.query_params.get('search')
        sort = request.query_params.get('sort')

        query = Q()
        if prix_min:
            query &= Q(prix__gte=float(prix_min))
        if prix_max:
            query &= Q(prix__lte=float(prix_max))
        if surface_min:
            query &= Q(surface__gte=float(surface_min))
        if chambre:
            query &= Q(chambre=int(chambre))
        if fumeur:
            query &= Q(fumeur=(fumeur == 'true'))
        if animaux:
            query &= Q(animaux=(animaux == 'true'))
        if wifi:
            query &= Q(wifi=(wifi == 'true'))
        if parking:
            query &= Q(parking=(parking == 'true'))
        if search:
            query &= (Q(titre__icontains=search) | Q(adresse__icontains=search))

        annonces = Annonce.objects.filter(query)

        # Apply sorting
        if sort == 'prix_asc':
            annonces = annonces.order_by('prix')
        elif sort == 'prix_desc':
            annonces = annonces.order_by('-prix')
        elif sort == 'date_desc':
            annonces = annonces.order_by('-date_disponibilite')
        elif sort == 'date_asc':
            annonces = annonces.order_by('date_disponibilite')
        elif sort == 'surface_desc':
            annonces = annonces.order_by('-surface')
        elif sort == 'surface_asc':
            annonces = annonces.order_by('surface')
        else:
            annonces = annonces.order_by('-date_publication')

        serializer = AnnonceSerializer(annonces, many=True, context={'request': request})
        return Response(serializer.data)

    elif request.method == 'POST':
        if not request.user.is_authenticated:
            return Response({"detail": "Authentification requise."}, status=status.HTTP_401_UNAUTHORIZED)
            
        serializer = AnnonceSerializer(data=request.data, context={'request': request})
        if serializer.is_valid():
            # Proprietaire or Student restriction checks if needed
            annonce = serializer.save(user=request.user)
            
            # Handle multiple images upload
            files = request.FILES.getlist('images')
            for image in files:
                AnnonceImage.objects.create(annonce=annonce, image=image)
                
            return Response(AnnonceSerializer(annonce, context={'request': request}).data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([AllowAny])
def api_annonce_detail(request, pk):
    """Retrieve, update, or delete a specific annonce."""
    annonce = get_object_or_404(Annonce, id=pk)
    
    if request.method == 'GET':
        serializer = AnnonceSerializer(annonce, context={'request': request})
        return Response(serializer.data)
        
    # Actions that require authentication
    if not request.user.is_authenticated:
        return Response({"detail": "Authentification requise."}, status=status.HTTP_401_UNAUTHORIZED)

    # Check permission (owner or admin/moderator for delete)
    if request.method == 'PUT':
        if annonce.user != request.user:
            return Response({"detail": "Non autorisé à modifier cette annonce."}, status=status.HTTP_403_FORBIDDEN)
        serializer = AnnonceSerializer(annonce, data=request.data, partial=True, context={'request': request})
        if serializer.is_valid():
            announcement = serializer.save()
            
            # Supprimer les images demandées
            images_to_delete = request.data.getlist('delete_images')
            if images_to_delete:
                AnnonceImage.objects.filter(id__in=images_to_delete, annonce=announcement).delete()
                
            # Ajouter les nouvelles images
            new_images = request.FILES.getlist('images')
            for image in new_images:
                AnnonceImage.objects.create(annonce=announcement, image=image)
                
            return Response(AnnonceSerializer(announcement, context={'request': request}).data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
    elif request.method == 'DELETE':
        if annonce.user == request.user or request.user.role in ['admin', 'moderateur']:
            annonce.delete()
            return Response({"detail": "Annonce supprimée avec succès."})
        return Response({"detail": "Non autorisé à supprimer cette annonce."}, status=status.HTTP_403_FORBIDDEN)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def api_mes_annonces(request):
    """Retrieve all annonces created by current authenticated user."""
    annonces = Annonce.objects.filter(user=request.user).order_by('-date_publication')
    serializer = AnnonceSerializer(annonces, many=True, context={'request': request})
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def api_rendre_disponible(request, pk):
    """Change availability of room(s)."""
    annonce = get_object_or_404(Annonce, id=pk)
    if annonce.user != request.user:
        return Response({"detail": "Action non autorisée."}, status=status.HTTP_403_FORBIDDEN)
        
    mode = request.data.get('mode')
    if mode == 'une':
        annonce.chambre = 1
    elif mode == 'toutes':
        annonce.chambre = annonce.chambre_initiale
    else:
        annonce.chambre = annonce.chambre_initiale
        
    annonce.disponibilite = True
    annonce.save()
    return Response({"detail": "L'annonce est maintenant disponible.", "annonce": AnnonceSerializer(annonce, context={'request': request}).data})


# ----------------- FAVORIS -----------------

@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def api_favoris(request):
    """GET list of favorites, or POST toggle a favorite status."""
    if request.method == 'GET':
        favoris = Favoris.objects.filter(user=request.user).select_related('annonce')
        annonces = [f.annonce for f in favoris]
        serializer = AnnonceSerializer(annonces, many=True, context={'request': request})
        return Response(serializer.data)
        
    elif request.method == 'POST':
        annonce_id = request.data.get('annonce_id')
        annonce = get_object_or_404(Annonce, id=annonce_id)
        favori, created = Favoris.objects.get_or_create(user=request.user, annonce=annonce)
        
        if not created:
            favori.delete()
            return Response({"favori": False, "detail": "Annonce retirée des favoris."})
        return Response({"favori": True, "detail": "Annonce ajoutée aux favoris."})


# ----------------- COLOCATION DEMANDES & NOTIFICATIONS -----------------

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def api_envoyer_demande(request, pk):
    """Send colocation request."""
    annonce = get_object_or_404(Annonce, id=pk)
    if DemandeColocation.objects.filter(demandeur=request.user, annonce=annonce).exists():
        return Response({"detail": "Vous avez déjà envoyé une demande pour cette annonce."}, status=status.HTTP_400_BAD_REQUEST)
        
    demande = DemandeColocation.objects.create(demandeur=request.user, annonce=annonce)
    
    # Create notification for owner
    Notification.objects.create(
        destinataire=annonce.user,
        message=f"{request.user.username} a demandé à rejoindre votre logement : {annonce.titre}",
        demande=demande
    )
    return Response(DemandeColocationSerializer(demande).data, status=status.HTTP_201_CREATED)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def api_traiter_demande(request, pk):
    """Accept or refuse colocation request."""
    demande = get_object_or_404(DemandeColocation, id=pk)
    if demande.annonce.user != request.user:
        return Response({"detail": "Action non autorisée."}, status=status.HTTP_403_FORBIDDEN)
        
    action = request.data.get('action') # 'accepter' or 'refuser'
    
    if action == 'accepter':
        demande.statut = 'acceptee'
        if demande.annonce.chambre > 1:
            demande.annonce.chambre -= 1
        elif demande.annonce.chambre == 1:
            demande.annonce.chambre = 0
            demande.annonce.disponibilite = False
        demande.annonce.save()
        
        message = (
            f"Votre demande pour l'annonce '{demande.annonce.titre}' a été acceptée.\n"
            f"Voici les coordonnées du propriétaire :\n"
            f"- Email : {demande.annonce.user.email}\n"
            f"- Téléphone : {demande.annonce.user.telephone or 'Non renseigné'}"
        )
    elif action == 'refuser':
        demande.statut = 'refusee'
        message = f"Votre demande pour l'annonce '{demande.annonce.titre}' a été refusée."
    else:
        return Response({"detail": "Action invalide."}, status=status.HTTP_400_BAD_REQUEST)
        
    demande.save()
    
    Notification.objects.create(
        destinataire=demande.demandeur,
        message=message,
        demande=demande
    )
    return Response(DemandeColocationSerializer(demande).data)

@api_view(['GET', 'POST', 'DELETE'])
@permission_classes([IsAuthenticated])
def api_notifications(request, pk=None):
    """Retrieve notifications, delete one or delete all."""
    if request.method == 'GET':
        notifications = Notification.objects.filter(destinataire=request.user).order_by('-date')
        serializer = NotificationSerializer(notifications, many=True)
        return Response(serializer.data)
        
    elif request.method == 'POST':
        # Mark all as read
        Notification.objects.filter(destinataire=request.user, lu=False).update(lu=True)
        return Response({"detail": "Toutes les notifications ont été marquées comme lues."})
        
    elif request.method == 'DELETE':
        if pk:
            notification = get_object_or_404(Notification, id=pk, destinataire=request.user)
            notification.delete()
            return Response({"detail": "Notification supprimée avec succès."})
        else:
            Notification.objects.filter(destinataire=request.user).delete()
            return Response({"detail": "Toutes les notifications ont été supprimées."})


# ----------------- SUPPORT & MESSAGES -----------------

@api_view(['POST'])
@permission_classes([AllowAny])
def api_contact(request):
    """Submit a contact support message."""
    serializer = ContactMessageSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({"detail": "Votre message a bien été envoyé. Merci !"}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ----------------- ADMIN MANAGEMENT -----------------

@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def api_admin_users(request, pk=None):
    """Admin endpoint to list, modify roles or delete users."""
    if request.user.role != 'admin':
        return Response({"detail": "Accès refusé."}, status=status.HTTP_403_FORBIDDEN)
        
    if request.method == 'GET':
        users = CustomUser.objects.exclude(id=request.user.id)
        serializer = CustomUserSerializer(users, many=True)
        return Response(serializer.data)
        
    elif request.method == 'PUT' and pk:
        user = get_object_or_404(CustomUser, id=pk)
        role = request.data.get('role')
        if role in ['User', 'admin', 'moderateur']:
            user.role = role
            user.save()
            return Response(CustomUserSerializer(user).data)
        return Response({"detail": "Rôle invalide."}, status=status.HTTP_400_BAD_REQUEST)
        
    elif request.method == 'DELETE' and pk:
        user = get_object_or_404(CustomUser, id=pk)
        user.delete()
        return Response({"detail": "Utilisateur supprimé avec succès."})

@api_view(['GET', 'DELETE'])
@permission_classes([IsAuthenticated])
def api_admin_messages(request, pk=None):
    """Admin endpoint to see support messages or delete them."""
    if request.user.role != 'admin':
        return Response({"detail": "Accès refusé."}, status=status.HTTP_403_FORBIDDEN)
        
    if request.method == 'GET':
        messages = ContactMessage.objects.all().order_by('-date_envoye')
        serializer = ContactMessageSerializer(messages, many=True)
        return Response(serializer.data)
        
    elif request.method == 'DELETE' and pk:
        message = get_object_or_404(ContactMessage, id=pk)
        message.delete()
        return Response({"detail": "Message supprimé avec succès."})
