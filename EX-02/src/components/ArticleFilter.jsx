import { useEffect, useState } from "react";
import axios from "axios";

export default function ArticleFilter() {
  const [articles, setArticles] = useState([]);
  const [journalists, setJournalists] = useState([]);
  const [categories, setCategories] = useState([]);

  const [selectedJournalist, setSelectedJournalist] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    fetchArticles();
    fetchJournalists();
    fetchCategories();
  }, []);

  const fetchArticles = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/articles"
      );
      setArticles(response.data);
    } catch (error) {
      console.error("Error fetching articles:", error);
    }
  };

  const fetchJournalists = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/journalists"
      );
      setJournalists(response.data);
    } catch (error) {
      console.error("Error fetching journalists:", error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/categories"
      );
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const applyFilters = async () => {
    try {
      // Filter by Journalist
      if (selectedJournalist) {
        const response = await axios.get(
          `http://localhost:5000/journalists/${selectedJournalist}/articles`
        );

        let filteredArticles = response.data;

        // Bonus: frontend category filtering
        if (selectedCategory) {
          filteredArticles = filteredArticles.filter(
            (article) =>
              String(article.categoryId) ===
              String(selectedCategory)
          );
        }

        setArticles(filteredArticles);
        return;
      }

      // Filter by Category
      if (selectedCategory) {
        const response = await axios.get(
          `http://localhost:5000/categories/${selectedCategory}/articles`
        );

        setArticles(response.data);
        return;
      }

      fetchArticles();
    } catch (error) {
      console.error("Error filtering articles:", error);
    }
  };

  const resetFilters = () => {
    setSelectedJournalist("");
    setSelectedCategory("");
    fetchArticles();
  };

  return (
    <div>
      <h2>Articles</h2>

      <div
        style={{
          marginBottom: "20px",
          display: "flex",
          gap: "10px",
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

        <label htmlFor="categoryFilter">
          Filter by Category:
        </label>

        <select
          id="categoryFilter"
          value={selectedCategory}
          onChange={(e) =>
            setSelectedCategory(e.target.value)
          }
        >
          <option value="">
            All Categories
          </option>

          {categories.map((category) => (
            <option
              key={category.id}
              value={category.id}
            >
              {category.name}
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
              By Journalist #{article.journalistId}
              {" | "}
              Category #{article.categoryId}
            </small>

            <br />

            <button disabled>Delete</button>
            <button disabled>Update</button>
            <button disabled>View</button>
          </li>
        ))}
      </ul>
    </div>
  );
}