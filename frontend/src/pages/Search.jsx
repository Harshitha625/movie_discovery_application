import { useState } from "react";
import API from "../services/api";
import MovieCard from "../components/MovieCard";

function Search() {

    const [query, setQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);

    const searchMovies = async (e) => {
        e.preventDefault();

        if (!query.trim()) {
            return;
        }

        setLoading(true);

        try {
            const response = await API.get("movies/search/", {
                params: {
                    query: query
                }
            });

            setMovies(response.data.results || []);

        } catch (error) {
            console.error(error);
            alert("Unable to search movies.");

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-5">

            <h2>Search Movies</h2>

            <form onSubmit={searchMovies} className="d-flex gap-2 my-4">

                <input
                    type="text"
                    className="form-control"
                    placeholder="Enter movie name..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />

                <button className="btn btn-dark" type="submit">
                    Search
                </button>

            </form>

            {loading && <p>Searching...</p>}

            <div className="row">
                {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>

            {!loading && movies.length === 0 && query && (
                <p>No movies found. Try another title.</p>
            )}

        </div>
    );
}

export default Search;