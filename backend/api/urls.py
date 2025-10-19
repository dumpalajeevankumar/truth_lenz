from django.urls import path
from .views import test_api
from .views import home
from .views import signup_view, login_view



urlpatterns = [
    path('', home),
    path('test/', test_api),
    path("signup/", signup_view, name="signup"),
    path("login/", login_view, name="login")
    
]
