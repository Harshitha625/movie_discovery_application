import requests

from django.conf import settings

from rest_framework.decorators import (
    api_view,
    permission_classes
)

from rest_framework.permissions import (
    AllowAny,
    IsAuthenticated
)

from rest_framework.response import Response

from rest_framework import status

from .models import Watchlist

from .serializers import WatchlistSerializer


# --------------------------------
# COMMON TMDB FUNCTION
# --------------------------------

def tmdb_request(endpoint, params=None):

    url = f"{settings.TMDB_BASE_URL}/{endpoint}"

    headers = {
        'Authorization': f'Bearer {settings.TMDB_ACCESS_TOKEN}',
        'accept': 'application/json'
    }

    try:

        response = requests.get(
            url,
            headers=headers,
            params=params,
            timeout=10
        )

        response.raise_for_status()

        return response.json()

    except requests.RequestException:

        return None


def tmdb_response(endpoint, params=None):

    data = tmdb_request(endpoint, params)

    if data is None:

        return Response(
            {'error': 'Unable to fetch movie information.'},
            status=status.HTTP_502_BAD_GATEWAY
        )

    return Response(data)


# --------------------------------
# POPULAR MOVIES
# --------------------------------

@api_view(['GET'])
@permission_classes([AllowAny])
def popular_movies(request):

    return tmdb_response('movie/popular')


# --------------------------------
# TRENDING MOVIES
# --------------------------------

@api_view(['GET'])
@permission_classes([AllowAny])
def trending_movies(request):

    time_window = request.query_params.get(
        'time_window',
        'week'
    )

    if time_window not in ['day', 'week']:

        return Response(
            {'error': 'time_window must be day or week.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    return tmdb_response(
        f'trending/movie/{time_window}'
    )


# --------------------------------
# SEARCH MOVIES
# --------------------------------

@api_view(['GET'])
@permission_classes([AllowAny])
def search_movies(request):

    query = request.query_params.get('query', '').strip()

    if not query:

        return Response(
            {'error': 'Search query is required.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    return tmdb_response(
        'search/movie',
        {'query': query}
    )


# --------------------------------
# MOVIE DETAILS
# --------------------------------

@api_view(['GET'])
@permission_classes([AllowAny])
def movie_details(request, movie_id):

    return tmdb_response(
        f'movie/{movie_id}'
    )


# --------------------------------
# MOVIE GENRES
# --------------------------------

@api_view(['GET'])
@permission_classes([AllowAny])
def movie_genres(request):

    return tmdb_response(
        'genre/movie/list'
    )


# --------------------------------
# MOVIES BY GENRE
# --------------------------------

@api_view(['GET'])
@permission_classes([AllowAny])
def movies_by_genre(request):

    genre_id = request.query_params.get('genre_id')

    if not genre_id:

        return Response(
            {'error': 'Genre ID is required.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if not genre_id.isdigit():

        return Response(
            {'error': 'Invalid genre ID.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    return tmdb_response(
        'discover/movie',
        {'with_genres': genre_id}
    )


# --------------------------------
# WATCHLIST - ADD MOVIE
# --------------------------------

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_to_watchlist(request):

    movie_id = request.data.get('movie_id')

    if not movie_id:

        return Response(
            {'error': 'Movie ID is required.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        movie_id = int(movie_id)

        if movie_id <= 0:
            raise ValueError

    except (ValueError, TypeError):

        return Response(
            {'error': 'Invalid movie ID.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    watchlist, created = Watchlist.objects.get_or_create(
        user=request.user,
        movie_id=movie_id
    )

    if not created:

        return Response(
            {'message': 'Movie already in watchlist.'},
            status=status.HTTP_200_OK
        )

    serializer = WatchlistSerializer(watchlist)

    return Response(
        serializer.data,
        status=status.HTTP_201_CREATED
    )


# --------------------------------
# WATCHLIST - VIEW MOVIES
# --------------------------------

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_watchlist(request):

    watchlist = Watchlist.objects.filter(
        user=request.user
    )

    serializer = WatchlistSerializer(
        watchlist,
        many=True
    )

    movie_details_list = []

    for item in serializer.data:

        movie_data = tmdb_request(
            f"movie/{item['movie_id']}"
        )

        if movie_data:

            movie_data['added_at'] = item['added_at']

            movie_details_list.append(movie_data)

    return Response(movie_details_list)


# --------------------------------
# WATCHLIST - REMOVE MOVIE
# --------------------------------

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def remove_from_watchlist(request, movie_id):

    try:
        movie = Watchlist.objects.get(
            user=request.user,
            movie_id=movie_id
        )

        movie.delete()

        return Response(
            {'message': 'Movie removed from watchlist.'},
            status=status.HTTP_200_OK
        )
    
    except Watchlist.DoesNotExist:
        return Response(
            {'error': 'Movie not found in watchlist.'},
            status=status.HTTP_404_NOT_FOUND
        )