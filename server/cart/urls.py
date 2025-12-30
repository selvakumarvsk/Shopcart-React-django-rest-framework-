from django.urls import path
from .views import *

urlpatterns = [
    path('category/',Category_view.as_view()),
    path('category/<int:pk>/',Category_detailedview.as_view()),
    path('product/',Product_view.as_view()),
    path('product/<int:pk>/',Product_detailedview.as_view()),
]