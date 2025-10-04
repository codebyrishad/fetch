import React, { useState, useEffect } from "react";

function   Connect(){
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/quotes")
      .then((res) => res.json())
      .then((data) => setQuotes(data.quotes.slice(0, 10))); 
  }, []);

  return (
    <div>
      {quotes.map((q) => (
        <h1 key={q.id}>{q.quote}</h1>
      ))}
    </div>
  );
}

export default Connect
