import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

function MovieDetails() {

    const { movieId } = useParams();

    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMovieDetails();
    }, [movieId]);

    const fetchMovieDetails = async () => {
        try {
            const response = await API.get(`movies/${movieId}/`);
            setMovie(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <h3 className="text-center mt-5">Loading...</h3>;
    }

    if (!movie) {
        return <h3 className="text-center mt-5">Movie not found.</h3>;
    }

    return (
        <div className="container mt-5">

            <div className="row">

                <div className="col-md-4">
                    {movie.poster_path && (
                        <img
                            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                            className="img-fluid rounded"
                            alt={movie.title}
                        />
                    )}
                </div>

                <div className="col-md-8">

                    <h1>{movie.title}</h1>

                    <p className="text-muted">
                        Release Date: {movie.release_date || "Unknown"}
                    </p>

                    <h5>⭐ {movie.vote_average?.toFixed(1) || "N/A"} / 10</h5>

                    <h4 className="mt-4">Overview</h4>

                    <p>{movie.overview || "No overview available."}</p>

                    {movie.genres && (
                        <p>
                            <strong>Genres: </strong>
                            {movie.genres.map((genre) => genre.name).join(", ")}
                        </p>
                    )}

                </div>

            </div>

        </div>
    );
}

export default MovieDetails;