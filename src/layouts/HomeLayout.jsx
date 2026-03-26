import React from "react";
import { Outlet, useNavigation } from "react-router";
import Header from "../components/Header";
import LatestNews from "../components/LatestNews";
import Navbar from "../components/Navbar";
import LeftAside from "../components/homelayout/LeftAside";
import RightAside from "../components/homelayout/RightAside";
import Loading from "../components/Loading";

const HomeLayout = () => {
  const { state } = useNavigation();
  console.log(state);
  return (
    <div>
      <header>
        <Header></Header>
        <section className="w-11/12 mx-auto bg-base-200">
          <LatestNews></LatestNews>
        </section>
        <section className="w-11/12 mx-auto ">
          <Navbar></Navbar>
        </section>
      </header>

      <main className="grid grid-cols-12 w-11/12 mx-auto gap-5 ">
        <aside className="col-span-3 sticky top-5 h-fit">
          <LeftAside></LeftAside>
        </aside>
        <section className="main col-span-6">
          {state == "loading" ?<Loading></Loading>: <Outlet></Outlet>}
        </section>
        <aside className="col-span-3 sticky top-5 h-fit">
          <RightAside></RightAside>
        </aside>
      </main>
    </div>
  );
};

export default HomeLayout;
