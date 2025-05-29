from datetime import timedelta, timezone
from django.forms import ValidationError
from django.shortcuts import get_object_or_404, render, redirect
from .forms import CustomUserForm
from django.contrib.auth import authenticate, login 
from .forms import LoginForm, AnnonceForm, AnnonceImageForm 
from .models import Annonce, AnnonceImage ,CustomUser, Favoris ,DemandeColocation, Notification, ContactMessage
from django.contrib.auth import logout
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from django.db.models import Q
from django.http import JsonResponse
from django.core.exceptions import PermissionDenied
from django.views.decorators.http import require_POST
from django.views.decorators.csrf import csrf_exempt
from .models import ChatbotConversation
import json
from django.http import JsonResponse
from django.contrib.auth.forms import PasswordChangeForm
from django.contrib.auth import update_session_auth_hash
from django.http import HttpResponseBadRequest 
from django.http import HttpResponseForbidden
from django.core.paginator import Paginator
from django.core.validators import validate_email
from django.core.exceptions import ValidationError as DjangoValidationError



def register(request):
    if request.method == 'POST':
        form = CustomUserForm(request.POST)
        if form.is_valid():
            user = form.save(commit=False)
            user.set_password(form.cleaned_data['password'])  
            user.save()
            messages.success(request, '✅ Inscription réussie ! Connectez-vous maintenant.')
            return redirect('login')  
    else:
        form = CustomUserForm()
    return render(request, 'register.html', {'form': form})

def login_view(request):
    if request.method == 'POST':
        form = LoginForm(request.POST)
        if form.is_valid():
            username = form.cleaned_data['username']
            password = form.cleaned_data['password']
            user = authenticate(request, username=username, password=password)
            if user is not None:
                login(request, user)
                messages.success(request, "connexion réussie.")
                return redirect('home')  
            else:
                form.add_error(None, "Nom d'utilisateur ou mot de passe incorrect.")
    else:
        form = LoginForm()
    return render(request, 'login.html', {'form': form})

def contact(request):
    return render(request, 'contact.html')


    

def services(request):
    return render(request, 'services.html')



def home(request):
    annonces = Annonce.objects.all()
    favoris_ids = []
    if request.user.is_authenticated:
        favoris_ids = list(Favoris.objects.filter(user=request.user).values_list('annonce_id', flat=True))

    return render(request, 'home.html', {
        'annonces': annonces,
        'favoris_ids': favoris_ids,
    })



def about(request):
    return render(request,'about.html')

def logout_view(request):
    logout(request)  
    messages.success(request, "Déconnexion réussie.")
    return redirect('home')  








@login_required
def ajouter_annonce(request):
    if request.method == 'POST':
        form = AnnonceForm(request.POST, request.FILES)  #conditon etduiant une seule annonce 
        if form.is_valid():
            annonce = form.save(commit=False)
            annonce.user = request.user  
            annonce.save()

           
            files = request.FILES.getlist('image')  
            for image in files:
                
                annonce_image = AnnonceImage(annonce=annonce, image=image)
                annonce_image.save()
            messages.success(request, "Votre annonce a été ajoutée avec succès.")

            return redirect('mesannonces')  

    else:
        form = AnnonceForm()

    return render(request, 'sidebarparts/annonce.html', {'formulaire': form}) 




@login_required
def mesannonces(request):
    # Récupère uniquement les annonces de l'utilisateur connecté
    annonces = Annonce.objects.filter(user=request.user).order_by('-date_publication')

    return render(request, 'sidebarparts/mesannonces.html', {
        'annonces': annonces,
    })

@login_required
def supprimer_annonce(request, id):

    annonce = get_object_or_404(Annonce, id=id)
    if request.user == annonce.user or request.user.role in ['admin', 'moderateur']:
        annonce.delete()
        messages.success(request, "Annonce supprimée avec succès.")
        return redirect('home')
    else:
        return redirect('home.html')  




def voirannonce(request, annonce_id):
    annonce = get_object_or_404(Annonce, id=annonce_id, user=request.user)
    # Déboguer - vérifier le nombre d'images
    user = request.user
    print(f"Nombre d'images: {annonce.images.count()}")
    return render(request, 'sidebarparts/voirannonce.html', {'annonce': annonce, 'user': user})


def justevoir(request, annonce_id):
    annonce = get_object_or_404(Annonce, id=annonce_id)
    print(f"Nombre d'images: {annonce.images.count()}")
    print(f"Longitude de l'annonce: {annonce.longitude}")
        
    context = {
        'annonce': annonce,
        'lat': annonce.latitude,
        'lng': annonce.longitude
    }
    return render(request, 'noauth/justevoir.html', context)


@login_required
def modifier_annonce(request, annonce_id):
    annonce = get_object_or_404(Annonce, id=annonce_id, user=request.user)
    
    if request.method == 'POST':
        form = AnnonceForm(request.POST, request.FILES, instance=annonce)
        
        if form.is_valid():
            announcement = form.save()
            images_to_delete = request.POST.getlist('delete_images')
            if images_to_delete:
                AnnonceImage.objects.filter(id__in=images_to_delete, annonce=annonce).delete()
            images = request.FILES.getlist('image')
            for image in images:
                AnnonceImage.objects.create(annonce=announcement, image=image)
            return redirect('mesannonces')
        else:
            messages.error(request, "Une erreur s'est produite. Veuillez vérifier les informations saisies.")
    else:
        form = AnnonceForm(instance=annonce)
    
    context = {
        'formulaire': form,
        'annonce': annonce,
        'titre_page': f"Modifier: {annonce.titre}",
    }
    
    return render(request, 'sidebarparts/modifier.html', context)




def recherche_annonces(request):
    """Fonction pour filtrer les annonces selon les critères"""
    if request.method == 'POST':
        # Récupération des données du formulaire
        prix_min = request.POST.get('prix_min')
        prix_max = request.POST.get('prix_max')
        surface_min = request.POST.get('surface_min')
        chambre = request.POST.get('chambre')
        fumeur = request.POST.get('fumeur')
        animaux = request.POST.get('animaux')
        wifi = request.POST.get('wifi')
        parking = request.POST.get('parking')
        
        # Construction de la requête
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
            query &= Q(fumeur=(fumeur == 'True'))
        if animaux:
            query &= Q(animaux=(animaux == 'True'))
        if wifi:
            query &= Q(wifi=(wifi == 'True'))
        if parking:
            query &= Q(parking=(parking == 'True'))
        
        # Exécution de la requête
        annonces = Annonce.objects.filter(query)
        
        # Préparation des résultats pour l'affichage
        resultats = []
        for annonce in annonces:
            # Récupérer la première image pour chaque annonce
            image = annonce.annonceimage_set.first()
            image_url = image.image.url if image else '/static/img/default.jpg'
            
            resultats.append({
                'id': annonce.id,
                'titre': annonce.titre,
                'description': annonce.description,
                'prix': annonce.prix,
                'adresse': annonce.adresse,
                'surface': annonce.surface,
                'chambre': annonce.chambre,
                'image': image_url,
            })
        
        return JsonResponse({'annonces': resultats})
    
    return JsonResponse({'error': 'Méthode non autorisée'}, status=405)

def manageusers(request):
    """Affiche tous les utilisateurs pour l'admin"""
    if not request.user.is_authenticated or request.user.role != 'admin':
        messages.error(request, "Accès refusé.")
        return redirect('home')
    
    users = CustomUser.objects.exclude(id=request.user.id)  # On exclut l'admin actuel de la liste
    return render(request, 'sidebarparts/gerer.html', {'users': users})


@require_POST
def manage_user_role(request, user_id):
    user = get_object_or_404(CustomUser, id=user_id)
    nouveau_role = request.POST.get('nouveau_role') 
    if nouveau_role in ['user', 'moderateur']:
        user.role = nouveau_role
        user.save()
        messages.success(request, "Rôle de l'utilisateur mis à jour avec succès.")
    else:
        messages.error(request, "Rôle invalide.")
    
    return redirect('manageusers')


@require_POST
def supprimer_utilisateur(request, user_id):
    """Supprimer un utilisateur"""
    user = get_object_or_404(CustomUser, id=user_id)
    user.delete()
    messages.success(request, "Utilisateur supprimé avec succès.")
    return redirect('manageusers')


@login_required
def modannonce(request, annonce_id):
    annonce = get_object_or_404(Annonce, id=annonce_id)

    if annonce.user != request.user:
        messages.error(request, "Vous n'êtes pas autorisé à modifier cette annonce.")
        return redirect('home')

    if request.method == 'POST':
        form = AnnonceForm(request.POST, request.FILES, instance=annonce)

        if form.is_valid():
            announcement = form.save()

            # Supprimer les images sélectionnées
            images_to_delete = request.POST.getlist('delete_images')
            if images_to_delete:
                AnnonceImage.objects.filter(
                    id__in=images_to_delete,
                    annonce=announcement
                ).delete()

            # Ajouter les nouvelles images
            new_images = request.FILES.getlist('images')  # le champ input doit s'appeler 'images'
            for image in new_images:
                AnnonceImage.objects.create(annonce=announcement, image=image)

            messages.success(request, "L'annonce a été modifiée avec succès.")
            return redirect('mesannonces')

        else:
            messages.error(request, "Veuillez corriger les erreurs dans le formulaire.")
    else:
        form = AnnonceForm(instance=annonce)

    context = {
        'formulaire': form,
        'annonce': annonce,
        'titre_page': f"Modifier l'annonce : {annonce.titre}",
    }
    return render(request, 'sidebarparts/modannonce.html', context)



@login_required
def rendre_disponible(request, annonce_id):
    annonce = get_object_or_404(Annonce, id=annonce_id)

    if annonce.user != request.user:
        messages.error(request, "Vous n'êtes pas autorisé à changer la disponibilité de cette annonce.")
        return redirect('home')

    mode = request.GET.get('mode')

    if mode == 'une':
        annonce.chambre = 1  # Rendre seulement une chambre dispo
    elif mode == 'toutes':
        annonce.chambre = annonce.chambre_initiale  # Rendre toutes dispo
    else:
        # Par défaut, si pas de mode fourni, on remet tout dispo
        annonce.chambre = annonce.chambre_initiale

    annonce.disponibilite = True
    annonce.save()

    messages.success(request, "L'annonce est maintenant disponible.")
    return redirect('home')

@login_required
def profile_update(request):
    user = request.user
    
    if request.method == 'POST':
        # Ne pas inclure le champ password dans le formulaire de mise à jour
        form = CustomUserForm(request.POST, instance=user)
        # Supprimer le champ password du formulaire car il nécessite un traitement spécial
        form.fields.pop('password')
        
        if form.is_valid():
            form.save()
            messages.success(request, 'Votre profil a été mis à jour avec succès!')
            return redirect('profile_update')
    else:
        # Ne pas afficher le mot de passe dans le formulaire initial
        form = CustomUserForm(instance=user)
        form.fields.pop('password')
    
    context = {
        'form': form,
        'user': user
    }
    return render(request, 'profile_update.html', context)

@login_required
def change_password(request):
    
    
    if request.method == 'POST':
        form = PasswordChangeForm(request.user, request.POST)
        if form.is_valid():
            user = form.save()
            # Mettre à jour la session pour que l'utilisateur ne soit pas déconnecté
            update_session_auth_hash(request, user)
            messages.success(request, 'Votre mot de passe a été modifié avec succès!')
            return redirect('profile_update')
        else:
            messages.error(request, 'Veuillez corriger les erreurs ci-dessous.')
    else:
        form = PasswordChangeForm(request.user)
    
    return render(request, 'change_password.html', {
        'form': form
    })



@login_required
def favoris(request):
    favoris = Favoris.objects.filter(user=request.user).select_related('annonce')
    favoris_annonces = [f.annonce for f in favoris]  # Extraire les annonces

    return render(request, 'favoris.html', {'favoris_annonces': favoris_annonces})


@login_required
def ajouter_favoris(request, annonce_id):
    annonce = get_object_or_404(Annonce, id=annonce_id)

    if request.method == "POST":
        favori, created = Favoris.objects.get_or_create(user=request.user, annonce=annonce)

        if not created:
            favori.delete()
            response_data = {'favori': False}
        else:
            response_data = {'favori': True}

        # Si la requête est AJAX (fetch), retourner JSON
        if request.headers.get('x-requested-with') == 'XMLHttpRequest':
            return JsonResponse(response_data)
        # Sinon redirection vers home
        return redirect('home')

    return HttpResponseBadRequest("Méthode non autorisée")


@login_required
def toggle_favoris(request):
    if request.method == "POST":
        annonce_id = request.POST.get("annonce_id")
        annonce = get_object_or_404(Annonce, id=annonce_id)

        favoris, created = Favoris.objects.get_or_create(user=request.user, annonce=annonce)
        messages.success(request, "Annonce ajoutee aux vos favoris.")

        if not created:
            favoris.delete()
            return JsonResponse({"favori": False})  # supprimé
        return JsonResponse({"favori": True})  # ajouté

    return JsonResponse({"error": "Méthode non autorisée"}, status=400)


@login_required
def supprimer_favoris(request, annonce_id):
    favoris = Favoris.objects.filter(user=request.user, annonce_id=annonce_id)
    if favoris.exists():
        favoris.delete()
        messages.success(request, "Annonce retirée de vos favoris.")
    return redirect(request.META.get('HTTP_REFERER', 'home'))


@login_required
def envoyer_demande(request, annonce_id):
    annonce = get_object_or_404(Annonce, id=annonce_id)
    

    # Empêcher les doublons
    if DemandeColocation.objects.filter(demandeur=request.user, annonce=annonce).exists():
        messages.info(request, "Vous avez déjà envoyé une demande.")
        return redirect('justevoir', annonce_id=annonce.id)

    demande = DemandeColocation.objects.create(demandeur=request.user, annonce=annonce)
    
    # Créer la notification pour le propriétaire
    Notification.objects.create(
        destinataire=annonce.user,
        message=f"{request.user.username} a demandé à rejoindre votre logement : {annonce.titre}",
        demande=demande
    )

    messages.success(request, "Demande envoyée avec succès.")
    return redirect('justevoir', annonce_id=annonce.id)




@login_required
def traiter_demande(request, demande_id):
    demande = get_object_or_404(DemandeColocation, id=demande_id)

    if demande.annonce.user != request.user:
        return HttpResponseForbidden("Action non autorisée.")
    
    if request.method == 'POST':
        action = request.POST.get('action')

        if action == 'accepter':
            demande.statut = 'acceptee'

            # Traitement selon le nombre de chambres
            if demande.annonce.chambre > 1:
                demande.annonce.chambre -= 1  # Diminue le nombre de chambres
            elif demande.annonce.chambre == 1:
                demande.annonce.chambre = 0
                demande.annonce.disponibilite = False  # Plus de chambres dispo

            demande.annonce.save()

            # Message enrichi avec les coordonnées du propriétaire
            message = (
                f"Votre demande pour l'annonce '{demande.annonce.titre}' a été acceptée.\n"
                f"Voici les coordonnées du propriétaire :\n"
                f"- Email : {demande.annonce.user.email}\n"
                f"- Téléphone : {demande.annonce.user.telephone or 'Non renseigné'}"
            )

        elif action == 'refuser':
            demande.statut = 'refusee'
            message = f"Votre demande pour l'annonce '{demande.annonce.titre}' a été refusée."

        demande.save()

        Notification.objects.create(
            destinataire=demande.demandeur,
            message=message,
            demande=demande
        )

        messages.success(request, f"Demande {action}ée.")
        return redirect('home')



def notifications(request):
    notifications = Notification.objects.filter(destinataire=request.user).order_by('-date')
    return render(request, 'notifications.html', {'notifications': notifications})


@login_required
@require_POST
def supprimer_notification(request, notification_id):
    """
    Supprime une notification spécifique appartenant à l'utilisateur connecté.
    """
    notification = get_object_or_404(Notification, id=notification_id, destinataire=request.user)

    try:
        notification.delete()
        messages.success(request, "Notification supprimée avec succès.")
    except Exception as e:
        messages.error(request, f"Erreur lors de la suppression : {str(e)}")

    return redirect('notifications')  # Remplace 'notifications' par le nom de ta vue/URL


@login_required
@require_POST
def supprimer_toutes_notifications(request):
    """
    Supprime toutes les notifications de l'utilisateur connecté.
    """
    try:
        notifications = Notification.objects.filter(destinataire=request.user)
        count = notifications.count()
        notifications.delete()
        messages.success(request, f"{count} notification(s) supprimée(s) avec succès.")
    except Exception as e:
        messages.error(request, f"Erreur lors de la suppression : {str(e)}")

    return redirect('notifications')  # Remplace 'notifications' par le nom de ta vue/URL




def contact_view(request):
    if request.method == 'POST':
        nom = request.POST.get('name')
        email = request.POST.get('email')
        message_text = request.POST.get('message')

        # Debug: Affichez les données reçues dans la console
        print(f"Données reçues : {nom}, {email}, {message_text}")

        if nom and email and message_text:  # Vérification basique
            ContactMessage.objects.create(
                nom=nom,
                email=email,
                message=message_text
            )
            messages.success(request, "Votre message a bien été envoyé. Merci !")
        else:
            messages.error(request, "Tous les champs sont obligatoires")

        return redirect('home')  # Important: redirect pas render

    return render(request, 'home.html')





def admin_message_list(request):
    messages_list = ContactMessage.objects.all().order_by('-date_envoye')
    return render(request, 'msgsupport.html', {'messages': messages_list})



def delete_message(request, message_id):
    if request.method == 'POST' and request.user.is_superuser:
        message = get_object_or_404(ContactMessage, id=message_id)
        message.delete()
        messages.success(request, 'Message supprimé avec succès.')
        return redirect('message_list')
        messages.error(request, 'Erreur lors de la suppression.')
    return redirect('message_list')