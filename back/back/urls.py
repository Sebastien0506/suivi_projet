"""
URL configuration for back project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.0/topics/http/urls/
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
from django.urls import path, include
from back.back_progress.views import get_csrf, register, login, check_login, logout, me, update_user, createProject, get_my_project, update_objectif, update_project, delete_objectif, delete_project
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView
)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/token/', TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/get_csrf/', get_csrf),
    path('api/register/', register),
    path('api/login/', login),
    path('api/password_reset/', include('django_rest_passwordreset.urls', namespace="password_reset")),
    path('api/check_login/', check_login),
    path('api/logout/', logout),
    path('api/me/', me),
    path('api/update_user/', update_user),
    path('api/create_project/', createProject),
    path('api/get_my_project/', get_my_project),
    path('api/update_objectif/', update_objectif),
    path('api/update_project/<int:project_id>/', update_project),
    path('api/delete_objectif/<int:objectif_id>/', delete_objectif),
    path('api/delete_project/<int:project_id>/', delete_project),
]
