import {useContext} from "react";
import {AuthContext} from "../../common/contexts/AuthContext.ts";

export interface ICourseItem {
  id: number;
  title: string;
  image: string;
  newPrice: number | null;
  price: number;
  rating: number | null;
  sectionsCount: number;
  language: { id: number, title: string, code: string },
  difficulty: { id: number, title: string, icon: string },
  category: { id: number, title: string },
  author: { id: number, fullName: string }
}


interface Props {
  x: ICourseItem;
}


export default function CourseItem({x}: Props) {
  const authContext = useContext(AuthContext);


  return (
    <div className="flex flex-row gap-5 w-169 h-47.25 p-[24px_20px_24px_24px] rounded-lg bg-[#1A1D1F]">
      <div className="w-46.25 h-35.25 shrink-0 overflow-hidden rounded-lg">
        <img className="w-full h-full object-cover" src={x.image} alt="image"/>
      </div>

      <div className="flex flex-col justify-between h-full w-full">
        <div>
          <h2 className="text-[#F7F9FA] text-[20px] font-bold"> {x.title}</h2>
          <p className="text-[14px] text-[#F7F9FA]/60"> {x.author.fullName} </p>
        </div>

        <div>
          {x.newPrice && <p className="text-[12px] text-[#F7F9FA]/60"> {x.price} uzs </p>}
          <p className="text-[#82CC27] text-[16px] font-bold"> {x.newPrice ? x.newPrice : x.price} uzs </p>
        </div>

        <div className="flex flex-row justify-between w-full">
          <div className="flex flex-row gap-3">
            <div className="flex flex-row gap-0.5 items-center">
              <img className="w-6 h-6" src={x.difficulty.icon} alt="icon"/>
              <p className="text-[#F7F9FA]/60 text-[14px]">{x.difficulty.title}</p>
            </div>

            <div className="w-px h-5 bg-[#3D4549]"/>

            <div className="flex flex-row gap-0.5 items-center">
              <img className="w-6 h-6" src="/sections.svg" alt="icon"/>
              <p className="text-[#F7F9FA]/60 text-[14px]"> {x.sectionsCount} ta bo'lim </p>
            </div>

            <div className="w-px h-5 bg-[#3D4549]"/>

            <div className="flex flex-row gap-0.5 items-center">
              <img className="w-6 h-6" src="/categories.svg" alt="icon"/>
              <p className="text-[#F7F9FA]/60 text-[14px]"> {x.category.title} </p>
            </div>
          </div>

          <button onClick={() => {
            if (!authContext.token) {
              alert("Ro'yxatdan o'tilmagan")
            } else {
              alert("Ro'yxatdan o'tilgan")
            }
          }}>
            <img src="/heart-outline.svg" alt="icon"/>
          </button>
        </div>
      </div>
    </div>
  );
}