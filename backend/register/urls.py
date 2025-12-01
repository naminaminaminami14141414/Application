from django.urls import path
from .  import views
urlpatterns=[
    path("register/",views.mango),
    path("reg/",views.mc),
    path("data/",views.registerdata),
    path("login/",views.login),
    path("fileupload/", views.file_upload),
    path("get/",views.getalldata),
    path("delete/",views.deletedata),
    path("update/",views.updatedata)
]