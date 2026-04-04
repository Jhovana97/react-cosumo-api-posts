import { useEffect, useState } from "react";
import { getData } from "../api/api";

function PostList() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        async function loadPosts() {
            const data = await getData();
            setPosts(data);
        }

        loadPosts(); 
    }, []);

    return (
  <>
    <h1>Posts (JSON)</h1>
    <pre>{JSON.stringify(posts, null, 2)}</pre>
  </>
);
}

export default PostList;