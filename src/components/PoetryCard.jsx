import { useContext, useEffect } from "react";
import { PoetryContext } from "../context/PoetryContext";
import {
  fetchPoemStart,
  fetchPoemSuccess,
  fetchPoemError,
} from "../context/poetryActions";

const PoetryCard = () => {
  const { poem, loading, searchTerm, dispatch } =
    useContext(PoetryContext);

  useEffect(() => {
    const fetchPoems = async () => {
      dispatch(fetchPoemStart);

      try {
        const res = await fetch(
          `https://poetrydb.org/lines/${searchTerm}`
        );
        const data = await res.json();

        // take first matching poem
        dispatch(fetchPoemSuccess(data[0].lines));
      } catch (error) {
        dispatch(fetchPoemError(error.message));
      }
    };

    fetchPoems();
  }, [searchTerm, dispatch]);

  if (loading) {
    return <p className="text-center">Loading poem...</p>;
  }

  return (
    <div className="card poetry-card shadow">
      <div className="card-body">
        <h2 className="card-title text-center">
          Poems about "{searchTerm}"
        </h2>
        <hr />
        {poem.map((line, index) => (
          <p key={index} className="poetry-line">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
};

export default PoetryCard;
