from django.urls import path
from .views import * 

urlpatterns = [
    path('register/', register, name='register'),
    path('login/', login_view, name='login'),
    path('logout/', logout_view, name='logout'),
    path('about/', about, name='about'),
    path('home/', home, name='home'),
    path('contact/', contact, name='contact'),
    path('services/', services, name='services'),
    path('favoris/', favoris, name='favoris'),
    path('ajouter_favoris/<int:annonce_id>/', ajouter_favoris, name='ajouter_favoris'),
    path('favoris/toggle/', toggle_favoris, name='toggle_favoris'),
    path('favoris/supprimer/<int:annonce_id>/', supprimer_favoris, name='supprimer_favoris'),
    path('mesannonces/', mesannonces, name='mesannonces'),
    path('ajouter_annonce/', ajouter_annonce, name='ajouter_annonce'),
    path('supprimer-annonce/<int:id>/', supprimer_annonce, name='supprimer_annonce'),
    path('annonce/<int:annonce_id>/', voirannonce, name='voirannonce'),
    path('modifier_annonce/<int:annonce_id>/', modifier_annonce, name='modifier_annonce'),
    path('recherche/', recherche_annonces, name='recherche_annonces'),
    path('justevoir/<int:annonce_id>/', justevoir, name='justevoir'),
    path('manageusers/', manageusers, name='manageusers'),
    path('manage_user_role/<int:user_id>/', manage_user_role, name='manage_user_role'),
    path('supprimer_utilisateur/<int:user_id>/', supprimer_utilisateur, name='supprimer_utilisateur'),
    path('modannonce/<int:annonce_id>/', modannonce, name='modannonce'),
    path('profile/update/', profile_update, name='profile_update'),
    path('profile/change-password/', change_password, name='change_password'),
    path('notifications/', notifications, name='notifications'),
    path('envoyer_demande/<int:annonce_id>/', envoyer_demande, name='envoyer_demande'),
    path('traiter-demande/<int:demande_id>/', traiter_demande, name='traiter_demande'),
    path('notifications/supprimer/<int:notification_id>/',supprimer_notification, name='supprimer_notification'),
    path('notifications/supprimer-toutes/', supprimer_toutes_notifications, name='supprimer_toutes_notifications'),
    path('annonce/<int:annonce_id>/rendre-disponible/', rendre_disponible, name='rendre_disponible'),
    path('contact_view/', contact_view, name='contact_view'),
    path('admin/messages/', admin_message_list, name='message_list'),
    path('admin/messages/<int:message_id>/delete/', delete_message, name='delete_message'),
   



   

    

 
    

       
]