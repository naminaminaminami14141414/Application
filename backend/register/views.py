from django.shortcuts import render
from django.http import HttpResponse,JsonResponse
import json
from.models import RegisterForm,fileupload
from django.views.decorators.csrf import csrf_exempt

def mango (request):
    return HttpResponse("<h1>This is django project</h1>")
def mc(request):
    return HttpResponse("<h1>welcome</h1>")
@csrf_exempt
def registerdata(request):
    if request.method=='POST':
        data=json.loads(request.body.decode("UTF-8"))
        firstname=data.get("firstname")
        lastname=data.get("lastname")
        email=data.get("email")
        password=data.get("password")
        Confirmpassword=data.get("Confirmpassword")
        registernumber=data.get("registernumber")
        phonenumber=data.get("phonenumber")
        address=data.get("address")
        RegisterForm.objects.create(
            firstname=firstname,
            lastname=lastname,
            email=email,
            password=password,
            Confirmpassword=Confirmpassword,
            registernumber=registernumber,
            phonenumber=phonenumber,
            address=address
 )
        return JsonResponse({"Message":"Registered Successfully"})
    return JsonResponse({"error":"only post method is allowed"})

@csrf_exempt
def login(request):
    if request.method=="POST":
         data=json.loads(request.body.decode("utf-8"))
         email=data.get("email")
         password=data.get("password")
         user=RegisterForm.objects.filter(email=email,password=password)
         if user:
             return JsonResponse({"Message":"Login sucessfully"})
         else:
             return JsonResponse({"Error":"Invalid email/password"})

    return JsonResponse({"error":"only Post method is allow"})

@csrf_exempt
def file_upload(request):
    if request.method=="POST":
        email=request.POST.get("email")
        queries=request.POST.get("queries")
        documentation=request.FILES.get("documentation")
        image=request.FILES.get("image")
        medialink=request.POST.get("medialink")
        fileupload.objects.create(
            email=email,
            queries=queries,
            image=image,
            medialink=medialink
        )
        return JsonResponse({"Message":"File Upload Succesfully"})
    return JsonResponse({"Error":"Only Post method is allowed"})

@csrf_exempt
def getalldata(request):
    if request.method=="GET":
        users= RegisterForm.objects.all()
        data=[]
        for user in users:
             data.append({
                "firstname":user.firstname,
                "lastname":user.lastname,
                "email":user.email,
                "password":user.password,
                "Confirmpassword":user.Confirmpassword,
                "registernumber":user.registernumber,
                "phonenumber":user.phonenumber,
                "address":user.address

             })
             print(users)
        return JsonResponse({"data":data})
    return JsonResponse({"Error":"only GET method"})
@csrf_exempt
def deletedata(request):
    if request.method=="DELETE":
        data=json.loads(request.body.decode("utf-8"))
        email=data.get("email")
        user=RegisterForm.objects.filter(email=email)
        if user.exists():
            user.delete()
            return JsonResponse({"message":"removed sucessfully"})
        else:
            return JsonResponse({"error":"not found"})
    return JsonResponse({"error":"only delete method"})

@csrf_exempt
def updatedata(request):
    if request.method=="PUT":
        data=json.loads(request.body.decode("utf-8"))
        email=data.get("email")
        RegisterForm.objects.filter(email=email).update(
            firstname=data.get("firstname"),
            lastname=data.get("lastname"),
            email=data.get("email"),
            password=data.get("password"),
            #confirmpassword=data.get("confirmpassword"),
            registernumber=data.get("registernumber"),
            #phone=data.get("phone"),
            address=data.get("address")
        )
        return JsonResponse({"message":"update sucessfully"})
    return JsonResponse({"error":"only put method"})