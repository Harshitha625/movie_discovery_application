from django.urls import path

from . import views


urlpatterns = [

    path(
        'popular/',
        views.popular_movies,
        name='popular_movies'
    ),

    path(
        'trending/',
        views.trending_movies,
        name='trending_movies'
    ),

    path(
        'search/',
        views.search_movies,
        name='search_movies'
    ),

    path(
        'genres/',
        views.movie_genres,
        name='movie_genres'
    ),

    path(
        'by-genre/',
        views.movies_by_genre,
        name='movies_by_genre'
    ),

    path(
        '<int:movie_id>/',
        views.movie_details,
        name='movie_details'
    ),

    path(
        'watchlist/',
        views.get_watchlist,
        name='get_watchlist'
    ),

    path(
        'watchlist/add/',
        views.add_to_watchlist,
        name='add_to_watchlist'
    ),

    path(
        'watchlist/<int:movie_id>/remove/',
        views.remove_from_watchlist,
        name='remove_from_watchlist'
    ),

]