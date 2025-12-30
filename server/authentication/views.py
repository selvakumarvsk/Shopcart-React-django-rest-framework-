from django.shortcuts import render
from rest_framework.decorators import APIView
from .models import Users
from rest_framework.response import Response
from django.contrib.auth import authenticate
from .serializer import CustomToken_serializer
# Create your views here.

class createUser(APIView):
    def post(self,request):
        user=Users(username=request.data['username'],email=request.data['email'])
        user.set_password(request.data['password'])
        user.save()
        return Response("new user created")
    
class LoginUser(APIView):
    def post(self,request):
        user_data = CustomToken_serializer(data = request.data)
        if user_data.is_valid():
            return Response(user_data.validated_data)
        return Response(user_data.errors)

        """manual"""
        # user_validate = authenticate(username=request.data['username'],password=request.data['password'])
        # if user_validate == None:
        #     return Response('invalid')
        # return Response('valid user')