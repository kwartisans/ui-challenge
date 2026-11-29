import { useEffect, useState } from "react";
import { getTopics } from "../services/topicService";
import Card from "./Card";
import type { FilterCategory } from "./MainScreen";
import type { Topic } from "../data/mockTopics";

interface ListProps {
  category: FilterCategory;
  search: string;
}

const List = ({ category, search }: ListProps) => {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  
  useEffect(() => {
    const fetchTopics = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const data = await getTopics();
        setTopics(data.topics);
      } catch (error) {
        console.error(error);
        setError("Unable to load topics. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchTopics();
  }, []);

  const filteredTopics = topics?.filter((topic) => {
    const matchesCategory = category === "All" || topic.category === category;

    const matchesSearch =
      topic.title.toLowerCase().includes(search.toLowerCase()) ||
      topic.summary.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex overflow-hidden flex-col h-full gap-6">
      <p className="text-black/70 text-base">{filteredTopics?.length} topics</p>

      {loading ? (
        <div className="flex flex-col items-center justify-center h-full gap-4">
          <div className="w-8 h-8 border-4 border-black/10 border-t-black rounded-full animate-spin" />
          <p className="text-black/60 text-sm">Loading topics...</p>
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center h-full gap-4">
          <p className="text-black/70 text-base">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="rounded-lg bg-black px-4 py-2 text-white text-sm"
          >
            Try again
          </button>
        </div>
      ) : filteredTopics?.length === 0 ? (
        <div className="flex rounded-2xl bg-black/5 flex-col items-center justify-center h-full gap-4">
          <p className="text-black/70 text-base">No topics found</p>
        </div>
      ) : (
        <div className="gap-4 grid md:grid-cols-2 grid-cols-1 xl:grid-cols-3 overflow-auto sm:pr-6 h-full">
          {filteredTopics?.map((topic) => (
            <Card topic={topic} key={topic.id} />
          ))}
        </div>
      )}
    </div>
  );
};

export default List;
