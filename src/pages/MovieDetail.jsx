import React from "react";
import { useParams } from "react-router-dom";
import movies from "../data/movies.json";

const MovieDetail = () => {
    const { id } = useParams();
    const movie = movies.find((m) => m.id === id);

    if (!movie) {
        return <p className="text-center text-red-500 mt-10">Movie not found.</p>;
    }

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-4">{movie.title}</h1>
            <div className="flex flex-col md:flex-row gap-6">
                <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full md:w-64 rounded shadow"
                />
                <div>
                    <p><span className="font-semibold">Year:</span> {movie.year}</p>
                    <p><span className="font-semibold">Rating:</span> {movie.rating}</p>
                    <p className="mt-4">{movie.description}</p>
                </div>
            </div>
        </div>
    );
};

export default MovieDetail;
