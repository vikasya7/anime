"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
type Anime = {
  id: string;
  title: string;
  url: string;
  image: string;
  releaseDate: string;
  subOrDub: string;
};
export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q");

  const [results, setResults] = useState<Anime[]>([]);
  const [page, setPage] = useState(1)
  const [hasNext, setHasNext] = useState(false);
  const [loading, setLoading] = useState(false);
  const fetchAnime=async(pageNumber=1)=>{
     if(!query) return;
     try {
        setLoading(true)
        const res=await fetch(`/api/search?q=${query}&page=${pageNumber}`)
        const data=await res.json()
        console.log(data)
        setHasNext(data.hasNextPage)
        if(pageNumber===1){
            setResults(data.results || [])
        }else{
            setResults((prev)=>[...prev,...data.results])
        }
     } catch (error) {
        console.log(error)
     }finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    setPage(1)
    fetchAnime(1)
  }, [query])
  return (
    <div>
      {/* Heading */}
      <h1 className="text-2xl font-bold text-white">
        Results for &quot;{query}&quot;
      </h1>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {results.map((anime, index) => (
          <div
            key={index}
            className="bg-gray-800 rounded-xl overflow-hidden hover:scale-105 transition cursor-pointer"
          >
            <img
              src={anime.image}
              alt={anime.title}
              className="w-full h-60 object-cover"
            />

            <div className="p-2">
              <p className="text-sm text-white font-semibold truncate">
                {anime.title}
              </p>

              <p className="text-xs text-gray-400">
                {anime.releaseDate || "N/A"}
              </p>

              <p className="text-xs text-purple-400">{anime.subOrDub}</p>
            </div>
          </div>
        ))}
      </div>

       {/* Load more */}
       {hasNext && (
         <div className="flex justify-center">
            <button
             onClick={()=>{
                const nextPage=page+1
                setPage(nextPage)
                fetchAnime(nextPage)
             }}
             className="px-6 py-3 bg-purple-600 rounded-lg hover:bg-purple-700"
            >
                {loading ? 'Loading...' : 'Load More'}
            </button>
         </div>
       )}
    </div>
  );
}
