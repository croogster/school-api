from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import StudentViewSet, CourseViewSet, TeacherViewSet # Ensure TeacherViewSet is imported!

router = DefaultRouter()
router.register(r'students', StudentViewSet)
router.register(r'courses', CourseViewSet)
router.register(r'teachers', TeacherViewSet) # <--- ADD THIS LINE

urlpatterns = [
    path('', include(router.urls)),     
]