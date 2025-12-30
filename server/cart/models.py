from django.db import models

# Create your models here.

class Category(models.Model):
    name = models.CharField(max_length=30)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'Categories'

    def __str__(self):
        return self.name

STATUS = [
    ('Draft','Draft'),
    ('Published','Published')
]

class Product(models.Model):
    name = models.CharField(max_length=30)
    description = models.TextField()
    image = models.ImageField(upload_to='products/',blank=True,null=True)
    category = models.ForeignKey(Category,on_delete=models.CASCADE,blank=True,null=True)
    original_price = models.IntegerField(null=False)
    selling_price = models.IntegerField(null=False)
    status = models.CharField(default='Published', choices=STATUS,blank=True,null=True)
    trending = models.BooleanField(default=False,blank=True,null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.name