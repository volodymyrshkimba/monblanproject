import Header from "./components/Header/Header";
import List from "./components/List/List";

import css from "./App.module.css";

import data from "./data";

function App() {
  return (
    <>
      <Header />
      <div className={css.pageWrapper}>
        <List posts={data.posts} />
      </div>
    </>
  );
}

export default App;
