import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Header from "../components/Header";
import RightAside from "../components/homelayout/RightAside";
import NewsDetailsCard from "../components/NewsDetailsCard";
import { useLoaderData, useParams } from "react-router";

const NewsDetails = () => {
  const data = useLoaderData();
  const { id } = useParams();
  const [news, setNews] = useState({});

  useEffect(() => {
    const foundNews = data.find((news) => {
      return news.id == id;
    });
    setNews(foundNews);
  }, [data, id]);

  return (
    <div>
      <header>
        <Header></Header>
      </header>

      <main className="mx-auto grid w-11/12 grid-cols-12 gap-5">
        <section className="col-span-9 ">
          <h2 className="font-semibold text-lg">News Details</h2>
          <NewsDetailsCard news={news}></NewsDetailsCard>
        </section>
        <aside className="col-span-3">
          <RightAside></RightAside>
        </aside>
      </main>
    </div>
  );
};

export default NewsDetails;
