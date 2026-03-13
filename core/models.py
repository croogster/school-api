from django.db import models

class Course(models.Model):
    name = models.CharField(max_length=100)
    course_code = models.CharField(max_length=10, unique=True)
    description = models.TextField(blank=True)
    credits = models.IntegerField(default=3)

    def __str__(self):
        return f"{self.course_code}: {self.name}"

class Teacher(models.Model):
    first_name = models.CharField(max_length=50)
    last_name = models.CharField(max_length=50)
    email = models.EmailField(unique=True)
    department = models.CharField(max_length=100, default="General Education")
    
    # ForeignKey moved here: Many Teachers -> One Course
    # null=True and blank=True allow a teacher to exist without a course assigned yet
    course = models.ForeignKey(
        Course, 
        on_delete=models.SET_NULL, 
        related_name='teachers', 
        null=True, 
        blank=True
    )
    
    def __str__(self):
        return f"Prof. {self.first_name} {self.last_name}"

class Student(models.Model):
    first_name = models.CharField(max_length=50)
    last_name = models.CharField(max_length=50)
    email = models.EmailField(unique=True)
    enrollment_date = models.DateField(auto_now_add=True)
    courses = models.ManyToManyField(Course, related_name='students', blank=True)

    def __str__(self):
        return f"{self.first_name} {self.last_name}"