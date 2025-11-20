import { Fragment } from "react";

function Greetings(props) {
    return ( 
       <div >
    <h1>Hello, {props.name} {props.surname}!</h1>;
    <h2>this text was not oroginally there </h2>
    </div>
    )
};

export default Greetings;