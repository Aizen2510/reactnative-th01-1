import { useState, useEffect } from "react";
import { Post } from "../../types";

const BASE_URL = "https://jsonplaceholder.typicode.com";

const fetchPostsApi = async (page: number, limit: number) => {
  const response = await fetch(`${BASE_URL}/posts?_page=${page}&_limit=${limit}`);
  return response.json();
};

export const usePosts = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [searchText, setSearchText] = useState("");

  const LIMIT = 10;

  const fetchPosts = async (reset = false) => {
    if (loading) return;

    setLoading(true);

    const targetPage = reset ? 1 : page;

    const data = await fetchPostsApi(targetPage, LIMIT);

    if (reset) {
      setPosts(data);
      setPage(2);
    } else {
      setPosts((prev) => [...prev, ...data]);
      setPage(page + 1);
    }

    setLoading(false);
  };

  const loadMore = () => {
    if (!loading) fetchPosts();
  };

  const refreshList = () => {
    setRefreshing(true);
    fetchPosts(true).then(() => setRefreshing(false));
  };

  const filteredPosts = posts.filter((p) =>
    p.title.toLowerCase().includes(searchText.toLowerCase())
  );

  useEffect(() => {
    fetchPosts(true);
  }, []);

  return {
    posts: filteredPosts,
    loading,
    refreshing,
    searchText,
    setSearchText,
    loadMore,
    refreshList
  };
};
