import React from 'react';

const Card = ({ data }) => {
    console.log(data);

    return (
        <div className='cardContainer'>
            {data.map((curItem, index) => {
                if (!curItem.urlToImage) {
                    return null;
                } else {
                    return (
                        <div 
                            className='card' 
                            key={curItem.url || index}
                        >
                            <img 
                                src={curItem.urlToImage} 
                                alt={curItem.title || "News"} 
                            />
                            <div className='content'>
                                <a 
                                    className='title' 
                                    onClick={() => window.open(curItem.url)}
                                    style={{ cursor: "pointer" }} 
                                >
                                    {curItem.title}
                                </a>
                                <p>{curItem.description}</p>
                                <button onClick={() => window.open(curItem.url)}>
                                    Read More
                                </button>
                            </div>
                        </div>
                    );
                }
            })}
        </div>
    );
};

export default Card;
