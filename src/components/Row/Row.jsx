import React, { useRef } from "react";
import "./Row.css";

const movies = [
  { id: 1, img: "https://image.tmdb.org/t/p/original/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg" },
  { id: 2, img: "https://image.tmdb.org/t/p/original/ggFHVNu6YYI5L9pCfOacjizRGt.jpg" },
  { id: 3, img: "https://image.tmdb.org/t/p/original/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg" },
  { id: 4, img: "https://image.tmdb.org/t/p/original/wlfDxbGEsW58vGhFljKkcR5IxDj.jpg" },
  { id: 5, img: "https://image.tmdb.org/t/p/original/4EYPN5mVIhKLfxGruy7Dy41dTVn.jpg" },
  { id: 6, img: "https://image.tmdb.org/t/p/original/8UlWHLMpgZm9bx6QYh0NFoq67TZ.jpg" },
  { id: 7, img: "https://image.tmdb.org/t/p/original/qJRB789ceLryrLvOKrZqLKr2CGf.jpg" },
//   { id: 8, img: "https://image.tmdb.org/t/p/original/xs7Dx72wr2H14uxu0H0RzTez2K2.jpg" },
  { id: 9, img: "https://image.tmdb.org/t/p/original/9zcbqSxdsRMZWHYtyCd1nXPr2xq.jpg" },
  { id: 10, img: "https://image.tmdb.org/t/p/original/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg" },
];

export default function Row({ title }) {
  const rowRef = useRef(null);
  const scroll = (dir) => {
    rowRef.current.scrollLeft += dir === "left" ? -600 : 600;
  };
  return (
    <div className="row">
      <h2 className="row__title">{title}</h2>
      <div className="row__wrapper">
        <button className="row__arrow left" onClick={() => scroll("left")}>◀</button>
        <div className="row__posters" ref={rowRef}>
          {movies.map((movie, index) => (
            <div className="poster__container" key={movie.id}>
              <span className="front__number">{index + 1}</span>
              <img className="row__poster" src={movie.img} alt="" />
            </div>
          ))}
        </div>
        <button className="row__arrow right" onClick={() => scroll("right")}>▶</button>
      </div>
    </div>
  );
}
