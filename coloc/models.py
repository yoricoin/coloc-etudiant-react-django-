from django.db import models
from django.contrib.auth.models import AbstractUser 
import datetime

# Create your models here.

class CustomUser (AbstractUser ):
    ville = models.CharField(max_length=255,blank=True, null=True)
    profession = models.CharField(max_length=255,blank=True, null=True)
    date_naissance = models.DateField(default=datetime.date.today, blank=True, null=True)
    telephone = models.CharField(max_length=100, blank=True, null=True)
    ecole = models.CharField(max_length=255,blank=True, null=True)
    POSTE_CHOICES = [
        ('Etudiant', 'Etudiant'),
        ('Proprietaire', 'Proprietaire'),
    ]
    statut = models.CharField(max_length=20, choices=POSTE_CHOICES, default='Etudiant')
    ROLE_CHOICES  = [
        ('User', 'User'),
        ('admin', 'admin'),
        ('moderateur', 'moderateur'),
    ]
    role = models.CharField(max_length=20, choices=ROLE_CHOICES , default='User')

    def __str__(self):
        return self.username



class Annonce(models.Model):
    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE, related_name='annonces')
    titre = models.CharField(max_length=255)
    description = models.TextField()
    date_publication = models.DateTimeField(auto_now_add=True)
    prix = models.DecimalField(max_digits=10, decimal_places=2)
    adresse = models.CharField(max_length=255)
    parking = models.BooleanField(default=False)
    animaux = models.BooleanField(default=False)
    fumeur = models.BooleanField(default=False)
    wifi = models.BooleanField(default=False)  
    chambre = models.IntegerField(default=1)
    chambre_initiale = models.IntegerField(default=1)  
    etage = models.IntegerField(default=1)
    date_disponibilite = models.DateField(default=datetime.date.today, blank=True, null=True)
    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True) 
    disponibilite = models.BooleanField(default=True)
    surface=models.IntegerField(default=100) 

    def __str__(self):
        return self.titre

    def save(self, *args, **kwargs):
        # Si c’est une nouvelle annonce, définir chambre_initiale
        if self.pk is None:
            self.chambre_initiale = self.chambre
        super().save(*args, **kwargs)

    

class AnnonceImage(models.Model):
    annonce = models.ForeignKey(Annonce, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='images/')

    def __str__(self):
        return f"Image for {self.annonce.titre}"
    

class ChatbotConversation(models.Model):
    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE, related_name='chatbot_conversations')
    message = models.TextField(max_length=1000)
    response = models.TextField(max_length=1000)
    timestamp = models.DateTimeField(auto_now_add=True)
    is_user_message = models.BooleanField(default=True)  # Pour distinguer les messages utilisateur/bot
    
    # Si vous voulez lier la conversation à une annonce spécifique
    annonce = models.ForeignKey(
        'Annonce', 
        on_delete=models.SET_NULL, 
        null=True, 
        blank=True,
        related_name='chatbot_conversations'
    )

    class Meta:
        ordering = ['-timestamp']  # Trier par date décroissante
        verbose_name = 'Conversation Chatbot'
        verbose_name_plural = 'Conversations Chatbot'
        indexes = [
            models.Index(fields=['user', 'timestamp']),  # Index pour meilleures performances
        ]

    def __str__(self):
        return f"{self.user.username} - {self.timestamp.strftime('%Y-%m-%d %H:%M')}"
    


class Favoris(models.Model):
    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE, related_name='favoris')
    annonce = models.ForeignKey(Annonce, on_delete=models.CASCADE, related_name='favoris')
    date_ajout = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'annonce')  # Un utilisateur ne peut pas ajouter la même annonce à ses favoris plusieurs fois

    def __str__(self):
        return f"{self.user.username} - {self.annonce.titre}"
    
class DemandeColocation(models.Model):
    ETAT_CHOICES = [
        ('en_attente', 'En attente'),
        ('acceptee', 'Acceptée'),
        ('refusee', 'Refusée'),
    ]
    demandeur = models.ForeignKey(CustomUser, on_delete=models.CASCADE, related_name='demandes_coloc')
    annonce = models.ForeignKey(Annonce, on_delete=models.CASCADE, related_name='demandes')
    date_demande = models.DateTimeField(auto_now_add=True)
    statut = models.CharField(max_length=20, choices=ETAT_CHOICES, default='en_attente')

    def __str__(self):
        return f"{self.demandeur.username} -> {self.annonce.titre} ({self.statut})"


class Notification(models.Model):
    destinataire = models.ForeignKey(CustomUser, on_delete=models.CASCADE)
    message = models.TextField()
    date = models.DateTimeField(auto_now_add=True)
    lu = models.BooleanField(default=False)
    demande = models.ForeignKey(DemandeColocation, on_delete=models.CASCADE, null=True, blank=True)

    def __str__(self):
        return f"Notif pour {self.destinataire.username} - {self.message}"



class ContactMessage(models.Model):
    nom = models.CharField(max_length=100)
    email = models.EmailField()
    message = models.TextField()
    date_envoye = models.DateTimeField(auto_now_add=True)
    lu = models.BooleanField(default=False)  # Ajout utile pour suivre les messages lus


    def __str__(self):
        return f"{self.nom} - {self.email}"