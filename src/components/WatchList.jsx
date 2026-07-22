import {useState,useEffect} from "react";
import WatchCard from "./WatchCard";

function WatchList(){
    const[search,setSearch] = useState("");
    const[brand,setBrand] = useState("All");
    const[watches] = useState([
        {
            id:1,
            image:"/images/rolex.jpg",
            brand:"Rolex",
            price:50000,
        },
        {
            id:2,
            image:"/images/titan.jpg",
            brand:"Titan",
            price:9000,
        },
        {
            id:3,
            image:"/images/sonata.jpg",
            brand:"Sonata",
            price:8000,
        },
        {
            id:4,
            image:"/images/fastrack.jpg",
            brand:"Fastrack",
            price:1500,

        },
        {
            id:5,
            image:"/images/casio.jpg",
            brand:"Casio",
            price:6000,
            

        },
        {
            id:6,
            image:"/images/apple.jpg",
            brand:"Apple",
            price:10000,

        },
        {
            id:7,
            image:"/images/ap.jpg",
            brand:"AP",
            price:4000,
        },
         
        
    ]);
    const filteredWatches = watches.filter((watch) => {
  return (
    watch.brand.toLowerCase().includes(search.toLowerCase()) &&
    (brand === "All" || watch.brand === brand)
  );
});
useEffect(() => {
  alert("Welcome to Watch Shop");
}, []);

function buyWatch(brand) {
  alert(brand + " Watch Added Successfully");
}const watchItems = filteredWatches.map((watch) => (
  <WatchCard
    key={watch.id}
    image={watch.image}
    brand={watch.brand}
    price={watch.price}
    buyWatch={() => buyWatch(watch.brand)}
  />
));

return(
      <div>
    <input
      type="text"
      placeholder="Search Watch"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

    <select
      value={brand}
      onChange={(e) => setBrand(e.target.value)}
    >
      <option>All</option>
      <option>Rolex</option>
      <option>Titan</option>
      <option>Sonata</option>
      <option>Fastrack</option>
      <option>Casio</option>
      <option>Apple</option>
      <option>AP</option>
    </select>

    {watchItems}
  </div>
);

}


export default WatchList;

