from django.db import models

class RegisterForm(models.Model):
    firstname=models.CharField(max_length=100)
    lastname=models.CharField(max_length=100)
    email=models.EmailField(unique=True)
    password=models.CharField(max_length=100)
    Confirmpassword=models.CharField(max_length=100)
    registernumber=models.CharField(max_length=100)
    phonenumber=models.CharField(max_length=100)
    address=models.TextField(max_length=100)
   

class fileupload(models.Model):
    email=models.EmailField(unique=True)
    queries=models.TextField(max_length=500)
    documentation=models.FileField(upload_to="doc/",blank=True,null=True)
    image=models.ImageField(upload_to="img/",blank=True,null=True)
    medialink=models.URLField(max_length=300)
    