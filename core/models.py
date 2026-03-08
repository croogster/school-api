from django.db import models

class Teacher(models.Model):
    first_name = models.CharField(max_length=50)
    last_name = models.CharField(max_length=50)
    email = models.EmailField(unique=True)
    department = models.CharField(max_length=100, default="General Education")

    def __str__(self):
        return f"Prof. {self.first_name} {self.last_name}"

class Course(models.Model):
    name = models.CharField(max_length=100)
    course_code = models.CharField(max_length=10, unique=True)
    description = models.TextField(blank=True)
    credits = models.IntegerField(default=3)
    
    # ForeignKey: One Teacher can teach many Courses
    teacher = models.ForeignKey(
        Teacher, 
        on_delete=models.CASCADE, 
        related_name='courses'
    )

    def __str__(self):
        return f"{self.course_code}: {self.name}"

class Student(models.Model):
    first_name = models.CharField(max_length=50)
    last_name = models.CharField(max_length=50)
    email = models.EmailField(unique=True)
    enrollment_date = models.DateField(auto_now_add=True)
    
    # ManyToMany: Students can enroll in many Courses, and vice-versa
    courses = models.ManyToManyField(
        Course, 
        related_name='students', 
        blank=True
    )

    def __str__(self):
        return f"{self.first_name} {self.last_name}"