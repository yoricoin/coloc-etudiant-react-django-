from django import forms
from .models import * 

class CustomUserForm(forms.ModelForm):
    class Meta:
        model = CustomUser 
        fields = ['username','email','password', 'date_naissance', 'statut', 'profession','ville' , 'ecole', 'telephone']
        widgets = {
            'password': forms.PasswordInput(),
            'date_naissance': forms.DateInput(attrs={'type': 'date'}),
            'telephone': forms.TextInput(attrs={'type': 'tel', 'pattern': '[0-9]{10}'})
        }



class LoginForm(forms.Form):
    username = forms.CharField(max_length=150)
    password = forms.CharField(widget=forms.PasswordInput())






class AnnonceForm(forms.ModelForm):
    class Meta:
        model = Annonce
        fields = ['titre', 'description', 'prix', 'adresse','surface','chambre','etage','date_disponibilite', 'parking', 'animaux', 'fumeur', 'wifi']
       


class AnnonceImageForm(forms.ModelForm):
    class Meta:
        model = AnnonceImage
        fields = ['image']


from .models import DemandeColocation

class DemandeColocationForm(forms.ModelForm):
    class Meta:
        model = DemandeColocation
        fields = []  # aucun champ à remplir, la demande est automatique