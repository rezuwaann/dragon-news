import React, { useState } from "react";
import { CiBookmark } from "react-icons/ci";
import { CiShare2 } from "react-icons/ci";
import { FaStar } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const { id, author, title, rating, total_view, thumbnail_url, details } =
    news;
  const formattedDate = new Date(author.published_date).toLocaleDateString();


  return (
    <div className="p-5  flex flex-col gap-5 rounded-lg shadow-2xl">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-5">
          <div>
            <img src={author.img} alt="" className="rounded-full h-15 w-15" />
          </div>
          <div>
            <h1 className="font-semibold">{author.name}</h1>
            <h2 className="text-accent">{formattedDate}</h2>
          </div>
        </div>

        <div className="flex text-2xl gap-2">
          <CiBookmark></CiBookmark>
          <CiShare2></CiShare2>
        </div>
      </div>

      <h1 className="font-bold text-2xl">{title}</h1>

      <img src={thumbnail_url} alt="" className="w-full rounded-lg" />
      <div>
        {details.length > 200 ? (
          <>
            {details.slice(0, 200)}
            <Link to={`/news-details/${id}`} className="text-red-500 hover:cursor-pointer font-semibold">...Read more</Link>
          </>
        ) : (
          { details }
        )}
      </div>

      <div>
        <div className="flex justify-between text-xl font-medium items-center">
          <div className="flex gap-3 items-center text-xl text-orange-400 ">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <p className="text-accent">{rating.number}</p>
          </div>
          <div className="flex items-center gap-3 text-accent ">
            <FaEye />
            <p>{total_view}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
