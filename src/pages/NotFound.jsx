import { useParams } from "react-router-dom";
import movies from "../data/movies.json";

const MovieDetail = () => {
    const { id } = useParams();
    const movie = movies.find((m) => m.id === id);

    if (!movie) {
        return <p>Movie not found</p>;
    }

    return (
        <div className="movie-detail-container p-4">
            <h2 className="text-2xl font-bold">{movie.title}</h2>
            <p className="text-gray-600">Year: {movie.year}</p>
            <p className="text-gray-600">Rating: {movie.rating}</p>
            <img
                src={movie.poster}
                alt={movie.title}
                className="my-4 w-64 h-auto rounded shadow"
            />
            <p>{movie.description}</p>
        </div>
    );
};

export default MovieDetail;
