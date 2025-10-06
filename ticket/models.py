from django.db import models

# Create your models here.

class Task(models.Model):
    name= models.CharField(max_length=100)
    description = models.TextField()
    create_date= models.DateField(auto_now_add=True)
    due_date= models.DateField()
    scheduled_date= models.DateField()
    closed = models.BooleanField(default=False)
    