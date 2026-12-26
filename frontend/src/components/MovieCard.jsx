import { Link } from "react-router-dom";

function MovieCard({ movie, onAddToWatchlist }) {

    const imageUrl = movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : null;

    return (
        <div className="col-md-3 col-sm-6 mb-4">

            <div className="card movie-card h-100">

                {imageUrl ? (
                    <img
                        src={imageUrl}
                        className="card-img-top movie-poster"
                        alt={movie.title}
                    />
                ) : (
                    <div className="poster-placeholder">
                        No Poster Available
                    </div>
                )}

                <div className="card-body d-flex flex-column">

                    <h5 className="card-title">
                        {movie.title}
                    </h5>

                    <p className="text-muted">
                        ⭐ {movie.vote_average?.toFixed(1) || "N/A"}
                    </p>

                    <Link
                        to={`/movie/${movie.id}`}
                        className="btn btn-dark mt-auto"
                    >
                        View Details
                    </Link>

                    {onAddToWatchlist && (
                        <button
                            className="btn btn-outline-primary mt-2"
                            onClick={() => onAddToWatchlist(movie.id)}
                        >
                            + Watchlist
                        </button>
                    )}

                </div>
            </div>
        </div>
    );
}

export default MovieCard;