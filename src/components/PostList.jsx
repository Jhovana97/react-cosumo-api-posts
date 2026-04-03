import { useEffect, useState } from "react";
import { getPosts } from "../api/api";

function PostList() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        async function loadPosts() {
            const data = await getPosts();
            setPosts(data);
        }

        loadPosts();
    }, []);

    return (
        <div>
            {posts.map((post) => (
                <div key={post.id}>
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                </div>
            ))}
        </div>
    );
}

export default PostList;