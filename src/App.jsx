import logo from './logo.svg';
import './App.css';
import React from 'react';


export  function App() {
  const date = new Date().getFullYear();

  return React.createElement(
    "div",
    { className: "App" },
    React.createElement(
      "header",
      { className: "App-header" },
      React.createElement("img", { src: logo, className: "App-logo", alt: "logo" }),
      React.createElement(
        "p",
        null,
        "Edit src/App.jsx and save to reload."
      ),
      React.createElement(
        "a",
        {
          className: "App-link",
          href: "https://reactjs.org",
          target: "_blank",
          rel: "noopener noreferrer"
        },
        "Learn React"
      ),
      React.createElement(
        "footer",
        null,
        date,
        ' год.'
      )
    )
  );
}
