import React from "react-dom";
import { Component } from "react";
function NewsItems(props) {
  
     

    return (
        
         

        <div className="my-4 mx-4">

            <div className="card" style={{color: document.body.style.color == "white" ? "black" : "black", backgroundColor: document.body.style.backgroundColor == "white" ? "lightgrey" : "lightgrey" }}>

                <img style={{ height: "180px" }} src={props.urlToImage} className="card-img-top" alt="..." />
                <span  style={{right:"0px", display:"flex", justifyContent:"flex-end", position:"absolute"}}className="position-absolute top-0 translate- badge rounded-pill bg-danger">
                    {props.source}
                    <span className="visually-hidden">unread messages</span>
                </span>
                <div className="card-body">
                    <h5 className="card-title">{props.title}</h5>

                    <p className="card-text">{props.description}</p>
                    <p className="card-text"><small>By {props.author} on {props.publishedAt}
                    </small></p>
                    <a href={props.url} target="_blank" className="btn btn-primary">Read more</a>

                </div>
            </div>

        </div>
    )

    // "https://ichef.bbci.co.uk/ace/branded_sport/1200/cpsprodpb/09c8/live/deef4660-874d-11f0-9cf6-cbf3e73ce2b9.jpg"
}
export default NewsItems;

