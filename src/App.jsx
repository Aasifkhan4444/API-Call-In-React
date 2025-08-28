import { getPosts } from "./api/index";
import { useEffect, useState } from "react";
import "./App.css";
import PostCard from "./components/PostCard";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getPosts().then((posts) => setData(posts));
  }, []);

  return (
    <div className="App">
      <div className="table-wrap">
        <table className="posts-table">
          {/* Column widths */}
          <colgroup>
            <col style={{ width: "80px" }} />
            <col style={{ width: "30%" }} />
            <col />
          </colgroup>

          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Body</th>
            </tr>
          </thead>

          <tbody>
            {data.length ? (
              data.map((e) => (
                <PostCard key={e.id} id={e.id} title={e.title} body={e.body} />
              ))
            ) : (
              <tr>
                <td className="no-data" colSpan={3}>Loading…</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
