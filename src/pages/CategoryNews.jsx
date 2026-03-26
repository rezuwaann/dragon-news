import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import NewsCard from "../components/NewsCard";

const CategoryNews = () => {
  const newsData = useLoaderData();
  //   console.log(newsData);
  const { id } = useParams();
  const [categoryNews, setCategoryNews] = useState([]);

  useEffect(() => {
    if (id == "0") {
      setCategoryNews(newsData);
      return;
    } else if (id == "1") {
      const filteredNews=newsData.filter((news)=> news.others.is_today_pick==true)
      setCategoryNews(filteredNews);
      return;
    }
    const filteredNews = newsData.filter((news) => news.category_id == id);

    setCategoryNews(filteredNews);
  }, [id, newsData]);

  return (
    <div>
        <h2>
       Total <span className="text-secondary font-semibold">{categoryNews.length} </span> news found
       </h2>

       <div className="grid grid-cols-1 gap-5 mt-5 ">
        {
            categoryNews.map(news=><NewsCard id={news.id} news={news}></NewsCard>)
        }
       </div>


    </div>
  );
};

export default CategoryNews;
