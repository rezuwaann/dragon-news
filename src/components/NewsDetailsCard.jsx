
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router";

const NewsDetailsCard = ({news}) => {


  //   console.log(data, id);

  
  

  const { category_id,image_url, details, title } = news;
  console.log(news);
  console.log(title);
  return (
    <div className="flex flex-col gap-5 mt-2">
      <img src={image_url} alt="" className="w-full h-[450px] object-cover" />
      <h2 className="font-bold text-2xl">{title}</h2>
      <p className="text-accent">{details}</p>
      <Link to={`/category/${category_id}`} className="btn btn-secondary text-white w-65 px-3 py-2 flex items-center justify-center gap-2">
      <FaArrowLeft></FaArrowLeft>
      All news in this category
      </Link>
    </div>
  );
};

export default NewsDetailsCard;
