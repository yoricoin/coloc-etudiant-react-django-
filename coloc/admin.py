from django.contrib import admin
from .models import *
# Register your models here.

admin.site.register(CustomUser )
admin.site.register(Annonce) 
admin.site.register(AnnonceImage)
admin.site.register(ContactMessage)



