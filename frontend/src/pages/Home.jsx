import { useEffect, useState } from "react";
import API from "../services/api";
import MovieCard from "../components/MovieCard";

function Home() {

    const [popularMovies, setPopularMovies] = useState([]);
    const [trendingMovies, setTrendingMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchMovies();
    }, []);

    const fetchMovies = async () => {
        try {
            const [popularResponse, trendingResponse] = await Promise.all([
                API.get("movies/popular/"),
                API.get("movies/trending/")
            ]);

            setPopularMovies(popularResponse.data.results || []);
            setTrendingMovies(trendingResponse.data.results || []);

        } catch (error) {
            console.error(error);
            setError("Unable to load movies. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const addToWatchlist = async (movieId) => {
        if (!localStorage.getItem("access_token")) {
            alert("Please login to add movies to your watchlist.");
            return;
        }

        try {
            await API.post("movies/watchlist/add/", {
                movie_id: movieId
            });

            alert("Movie added to your watchlist!");

        } catch (error) {
            console.error(error);
            alert("Unable to add movie.");
        }
    };

    if (loading) {
        return <h3 className="text-center mt-5">Loading movies...</h3>;
    }

    if (error) {
        return <p className="text-center text-danger mt-5">{error}</p>;
    }

    return (
        <div className="container mt-4">

            <h2 className="mb-4">🔥 Trending Movies</h2>

            <div className="row">
                {trendingMovies.map((movie) => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        onAddToWatchlist={addToWatchlist}
                    />
                ))}
            </div>

            <hr className="my-4" />

            <h2 className="mb-4">⭐ Popular Movies</h2>

            <div className="row">
                {popularMovies.map((movie) => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        onAddToWatchlist={addToWatchlist}
                    />
                ))}
            </div>

        </div>
    );
}

export default Home;