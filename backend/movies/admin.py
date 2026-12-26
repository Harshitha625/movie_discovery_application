from django.contrib import admin

from .models import Watchlist


@admin.register(Watchlist)
class WatchlistAdmin(admin.ModelAdmin):

    list_display = [
        'id',
        'user',
        'movie_id',
        'added_at'
    ]

    list_filter = [
        'added_at'
    ]

    search_fields = [
        'user__username',
        'movie_id'
    ]