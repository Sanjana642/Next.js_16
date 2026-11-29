import Image from "next/image";
import Banner from "./components/home-components/banner";
import LatestProducts from "./components/home-components/latestProducts";

export const metadata = {  // in client-side component metadata does not work 
// it only works on - server side component

};

export default function Home() {

  metadata.title = "Home Page"
  metadata.description = "Home Description"
  return (
    <>

      <Banner/>

      <LatestProducts/>


      <h1 className="text-3xl font-bold text-center">Welcome to Home Component</h1>
    
    </>
  );
}
