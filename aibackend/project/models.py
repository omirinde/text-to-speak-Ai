from django.db import models





class Post(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    
    
class Postimage(models.Model):
    # If these lines aren't here, add them and SAVE the file
    name = models.CharField(max_length=255)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    image = models.ImageField(upload_to="posts/", null=True, blank=True)
    