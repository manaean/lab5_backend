import { useEffect, useState } from 'react';
import axios from 'axios';

export default function ArticleFilterByJournalist() {
  const [articles, setArticles] = useState([]);
  const [journalists, setJournalists] = useState([]);
  const [selectedJournalist, setSelectedJournalist] = useState('');

  // Fetch all articles when component mounts
  useEffect(() => {
    fetchArticles();
    fetchJournalists();
  }, []);

  const fetchArticles = async () => {
    try {
      const response = await axios.get(
        'http://localhost:5000/articles'
      );

      setArticles(response.data);
    } catch (error) {
      console.error('Error fetching articles:', error);
    }
  };

  const fetchJournalists = async () => {
    try {
      const response = await axios.get(
        'http://localhost:5000/journalists'
      );

      setJournalists(response.data);
    } catch (error) {
      console.error('Error fetching journalists:', error);
    }
  };

  const applyFilters = async () => {
    try {
      if (!selectedJournalist) {
        fetchArticles();
        return;
      }

      const response = await axios.get(
        `http://localhost:5000/journalists/${selectedJournalist}/articles`
      );

      setArticles(response.data);
    } catch (error) {
      console.error('Error filtering articles:', error);
    }
  };

  const resetFilters = () => {
    setSelectedJournalist('');
    fetchArticles();
  };

  return (
    <div>
      <h2>Articles</h2>

      <div
        style={{
          marginBottom: '20px',
          display: 'flex',
          gap: '10px',
        }}
      >
        <label htmlFor="journalistFilter">
          Filter by Journalist:
        </label>

        <select
          id="journalistFilter"
          value={selectedJournalist}
          onChange={(e) =>
            setSelectedJournalist(e.target.value)
          }
        >
          <option value="">
            All Journalists
          </option>

          {journalists.map((journalist) => (
            <option
              key={journalist.id}
              value={journalist.id}
            >
              {journalist.name}
            </option>
          ))}
        </select>

        <button onClick={applyFilters}>
          Apply Filters
        </button>

        <button onClick={resetFilters}>
          Reset Filters
        </button>
      </div>

      <ul>
        {articles.map((article) => (
          <li key={article.id}>
            <strong>{article.title}</strong>
            <br />

            <small>
              By Journalist #{article.journalistId} | Category #
              {article.categoryId}
            </small>

            <br />

            <button disabled>
              Delete
            </button>

            <button disabled>
              Update
            </button>

            <button disabled>
              View
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}