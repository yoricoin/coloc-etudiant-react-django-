"""
URL configuration for nom_du_projet project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include, re_path
from django.conf import settings
from django.conf.urls.static import static
from django.views.generic import TemplateView
from coloc import api_views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('coloc/', include('coloc.urls')),
    
    # Root level API endpoints
    path('api/csrf/', api_views.api_csrf_token, name='root_api_csrf'),
    path('api/status/', api_views.api_user_status, name='root_api_status'),
    path('api/login/', api_views.api_login, name='root_api_login'),
    path('api/register/', api_views.api_register, name='root_api_register'),
    path('api/logout/', api_views.api_logout, name='root_api_logout'),
    path('api/profile/update/', api_views.api_profile_update, name='root_api_profile_update'),
    path('api/profile/change-password/', api_views.api_change_password, name='root_api_change_password'),
    path('api/annonces/', api_views.api_annonces, name='root_api_annonces'),
    path('api/annonces/<int:pk>/', api_views.api_annonce_detail, name='root_api_annonce_detail'),
    path('api/mesannonces/', api_views.api_mes_annonces, name='root_api_mes_annonces'),
    path('api/annonces/<int:pk>/rendre-disponible/', api_views.api_rendre_disponible, name='root_api_rendre_disponible'),
    path('api/favoris/', api_views.api_favoris, name='root_api_favoris'),
    path('api/envoyer_demande/<int:pk>/', api_views.api_envoyer_demande, name='root_api_envoyer_demande'),
    path('api/traiter_demande/<int:pk>/', api_views.api_traiter_demande, name='root_api_traiter_demande'),
    path('api/notifications/', api_views.api_notifications, name='root_api_notifications'),
    path('api/notifications/<int:pk>/', api_views.api_notifications, name='root_api_notification_detail'),
    path('api/contact/', api_views.api_contact, name='root_api_contact'),
    path('api/admin/users/', api_views.api_admin_users, name='root_api_admin_users'),
    path('api/admin/users/<int:pk>/', api_views.api_admin_users, name='root_api_admin_user_detail'),
    path('api/admin/messages/', api_views.api_admin_messages, name='root_api_admin_messages'),
    path('api/admin/messages/<int:pk>/', api_views.api_admin_messages, name='root_api_admin_message_detail'),

    # React App Entry Point
    path('', TemplateView.as_view(template_name='index.html'), name='react-root'),
    
    # Catch-all pattern for React Router frontend routing
    re_path(r'^(?!admin/|coloc/|api/|static/|media/).*$', TemplateView.as_view(template_name='index.html'), name='react-router-fallback'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)