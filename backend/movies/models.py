from django.db import models
from django.contrib.auth.models import User


class Watchlist(models.Model):
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='watchlist'
    )
    movie_id = models.IntegerField()
    added_at = models.DateTimeField(
        auto_now_add=True
    )

    class Meta:
        unique_together = ('user', 'movie_id')
        ordering = ['-added_at']

    def __str__(self):
        return f"{self.user.username} - {self.movie_id}"