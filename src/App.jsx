import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import PostList from "./components/PostList";

function App() {
  return (
    <>
      <h1>Posts</h1>
      <PostList></PostList>
    </>
  );
}

export default App;