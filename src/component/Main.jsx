import { AiTwotoneExperiment } from "react-icons/ai";
import { TbGridDots } from "react-icons/tb";
import { CiSearch } from "react-icons/ci";
import { HiMicrophone } from "react-icons/hi2";
import { PiCamera } from "react-icons/pi";
import { SiGooglechrome } from "react-icons/si";
import { FaGithub } from "react-icons/fa";
import { RiFlag2Fill } from "react-icons/ri";
import { FaReact } from "react-icons/fa";
// import { LiaCloudUploadAltSolid } from "react-icons/lia";
export const Main = () => {
    return<>
        <header>
            <nav className="container bg-teal-800 mx-auto">
                <ul className="flex h-11 p-2 items-center justify-end gap-9 capitalize text-1xl text-white">
                    <li className="navli">
                        gmail
                    </li>
                    <li className="navli">
                        images
                    </li>
                    <li className="navhover  ">
                        <AiTwotoneExperiment />
                    </li>
                    <li className=" navhover ">
                        <TbGridDots />
                    </li>
                    <li className="navhover size-9 bg-green-900 flex justify-center items-center rounded-full">
                        S
                    </li>
                </ul>
            </nav>
        </header>
        <main className="container mx-auto pt-30 h-screen bg-teal-800 ">
            <h1 className="flex  h-30 justify-center items-center  text-8xl capitalize  text-white font-serif font-semibold ">
                google
            </h1>
            <div className="h-12 bg-white w-2/4 mx-auto mt-12 flex  items-center rounded-full p-5 justify-between">
                <div className="flex items-center">
                    <span>
                        <CiSearch />

                    </span >
                    <input type="text" placeholder="search google or type a uRL" className=" w-60 pl-4 text-1xl capitalize outline-0" />
                </div>
               
                <div className="flex items-center ">
                    <span className="text-2xl">
                        <HiMicrophone />
                    </span>
                    <span className="pl-4 text-2xl">
                        <PiCamera />
                    </span>
                </div>
            </div>
            <div className="bg-tealCustom mt-6 h-1/5 w-3/4 mx-auto flex justify-center items-center">
                <ul className="flex justify-evenly items-center w-full px-5">
                    <li className="mainli ">
                        <span className="mainspan"><SiGooglechrome /></span>
                        <p className="text-white">web store</p>
                    </li>
                    <li  className="mainli">
                        <span className="mainspan"><FaGithub /></span>
                        <p className="text-white">github</p>
                    </li>
                    <li  className="mainli">
                        <span className="mainspan"><RiFlag2Fill /></span>
                        <p className="text-white">font awesome</p>
                    </li>
                    <li  className="mainli">
                        <span className="mainspan"><FaReact /></span>
                        <p className="text-white">react</p>
                    </li>
                    <li  className="mainli">
                        <span className="mainspan "><img src="1.png" alt="1" className="size-7" /></span>
                        <p className="text-white">cahtgpt</p>
                    </li>
                    
                </ul>
            </div>
        </main>
    </>
}