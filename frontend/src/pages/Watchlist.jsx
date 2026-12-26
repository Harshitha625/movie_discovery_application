import { useEffect, useState } from "react";
import API from "../services/api";
import MovieCard from "../components/MovieCard";

function Watchlist() {

    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchWatchlist();
    }, []);

    const fetchWatchlist = async () => {
        try {
            const response = await API.get("movies/watchlist/");
            setMovies(response.data);

        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const removeFromWatchlist = async (movieId) => {
        try {
            await API.delete(`movies/watchlist/${movieId}/remove/`);

            setMovies((previousMovies) =>
                previousMovies.filter((movie) => movie.id !== movieId)
            );

        } catch (error) {
            console.error(error);
            alert("Unable to remove movie.");
        }
    };

    if (loading) {
        return <h3 className="text-center mt-5">Loading watchlist...</h3>;
    }

    return (
        <div className="container mt-5">

            <h2 className="mb-4">My Watchlist 🎬</h2>

            {movies.length === 0 ? (
                <p>Your watchlist is empty.</p>
            ) : (
                <div className="row">

                    {movies.map((movie) => (
                        <MovieCard
                            key={movie.id}
                            movie={movie}
                            onAddToWatchlist={() =>
                                removeFromWatchlist(movie.id)
                            }
                        />
                    ))}

                </div>
            )}

        </div>
    );
}

export default Watchlist;