import React from "react";
import { FaEye, FaStar, FaShareAlt, FaRegBookmark } from "react-icons/fa";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const {
    id,
    title,
    author,
    thumbnail_url,
    details,
    rating,
    total_view,
    tags,
  } = news;

  const date = new Date(author.published_date).toLocaleDateString("en-GB");

  return (
    <div className="card bg-base-100 shadow-xl  rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full"
          />
          <div>
            <h2 className="font-semibold">{author.name}</h2>
            <p className="text-sm text-gray-500">{date}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <FaRegBookmark className="text-gray-500 cursor-pointer hover:text-primary"></FaRegBookmark>
          <FaShareAlt className="text-gray-500 cursor-pointer hover:text-primary" />
        </div>
      </div>

      {/* Thumbnail */}
      <figure>
        <img
          src={thumbnail_url}
          alt={title}
          className="w-full h-64 object-cover"
        />
      </figure>

      {/* Content */}
      <div className="card-body">
        <h2 className="card-title text-lg font-bold">{title}</h2>
        <p className="text-gray-600 text-sm">
          {details.slice(0, 200)}...
          <Link
            to={`/news-details/${id}`}
            className="text-primary font-semibold cursor-pointer hover:underline"
          >
            Read More
          </Link>
        </p>

        <div className="flex items-center justify-between mt-4 text-sm text-gray-600">
          <div className="flex items-center gap-1 text-orange-500">
            <FaStar />
            <span>{rating.number}</span>
          </div>
          <div className="flex items-center gap-1">
            <FaEye />
            <span>{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
