import React, { useEffect, useState } from 'react';
import Card from './Card';

const News = () => {
    const [search, setSearch] = useState("india");
    const [newsData, setNewsData] = useState(null);
    const API_KEY = "8fba53d0d45646838b5f4e047497c82a";

    const getData = async () => {
        try {
            const response = await fetch(`https://newsapi.org/v2/everything?q=${search}&apiKey=${API_KEY}`);
            const jsonData = await response.json();
            
            if (!jsonData.articles) {
                console.error("No articles found", jsonData);
                setNewsData([]);
                return;
            }

            console.log(jsonData.articles);
            let dt = jsonData.articles.slice(0, 10);
            setNewsData(dt);
        } catch (error) {
            console.error("Error fetching news:", error);
            setNewsData([]);
        }
    };

    useEffect(() => {
        getData();
    }, []);

    const handleInput = (e) => {
        console.log(e.target.value);
        setSearch(e.target.value);
    };

    const userInput = (event) => {
        setSearch(event.target.value);
    };

    return (
        <>
            <div>
                <nav>
                    <div>
                        <h1>News Feeder</h1>
                    </div>
                    <ul>
                        <a>All News</a>
                        <a>Trendy</a>
                    </ul>
                    <div className='searchBar'>
                        <input
                            type='text'
                            placeholder='Search News'
                            value={search}
                            onChange={handleInput}
                        />
                        <button onClick={getData}>Search</button>
                    </div>
                </nav>
                <div className='categoryBtn'>
                    <button onClick={userInput} value="sports">Sports</button>
                    <button onClick={userInput} value="politics">Politics</button>
                    <button onClick={userInput} value="entertainment">Entertainment</button>
                    <button onClick={userInput} value="health">Health</button>
                    <button onClick={userInput} value="fitness">Fitness</button>
                </div>
                <div>
                    {newsData ? <Card data={newsData} /> : null}
                </div>
            </div>
        </>
    );
};

export default News;
