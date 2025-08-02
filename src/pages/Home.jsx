import React from "react";
import movies from "../data/movies.json";
import { Link } from "react-router-dom";

const Home = () => {
    return (
        <div className="p-4">
            <h1 className="text-3xl font-bold mb-6">Movie Database</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {movies.map((movie) => (
                    <Link to={`/movies/${movie.id}`} key={movie.id}>
                        <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition duration-300">
                            <img
                                src={movie.poster}
                                alt={movie.title}
                                className="w-full h-64 object-cover"
                            />
                            <div className="p-4">
                                <h2 className="text-xl font-semibold">{movie.title}</h2>
                                <p className="text-gray-600">Year: {movie.year}</p>
                                <p className="text-gray-600">Rating: {movie.rating}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Home;
