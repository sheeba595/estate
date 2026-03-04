import "./Property.css"
import {Link} from "react-router-dom";
const Properties=()=>{
    return (
        <>
        
        <div className="main-1">
            <p className="main-text"><span className="grey">Home</span> / 123 Maple Street</p>
            <img src="Depth 6, Frame 0 (1).jpg" alt="img" className="main-img" />
            <h3>$850,000</h3>
            <p className="main-text">123 Maple Street, Anytown, CA 91234</p>
<div className="buttons">
    <div className="contact">
    <Link to="/contact">Contact Agent</Link>
</div>
<div className="visit">
    Book Visit
</div>
</div>
<h3>Property Overview</h3>
<div className="table">
    <div className="left">
        <p className="grey">Property Type</p>
        <p><strong>Single Family Home</strong></p>
        <br /><p className="grey">Bathrooms</p>
        <p><strong>3</strong></p>
        <br /><p className="grey">Year Built</p>
        <p><strong>2015</strong></p>
    </div>
    <div className="right">
        <p className="grey">Bedrooms</p>
        <p><strong>4</strong></p>
        <br />
        <p className="grey">Size</p>
        <p><strong>2,500 sq ft</strong></p>
        <br />
        <p className="grey">Parking</p>
        <p><strong>2-Car Garage</strong></p>
    </div>
</div>
<h3>Amenities</h3>
<ul>
    <li>Central Air Conditioning</li>
    <li>Fireplace</li>
    <li>Hardwood Floors</li>
    <li>Stainless Steel Appliances</li>
    <li>Walk-in Closet</li>
    <li>Backyard</li>
</ul>

<h3>Description</h3>
<p id="para">Welcome to this stunning 4-bedroom, 3-bathroom single-family home located in the desirable Anytown neighborhood. Built in 2015, this property boasts 2,500 sq ft of 
living space, featuring a modern kitchen with stainless steel appliances, hardwood floors throughout, and a cozy fireplace in the living room. The master suite includes a 
walk-in closet and en-suite bathroom. Enjoy the convenience of a 2-car garage and a spacious backyard perfect for entertaining. This home is equipped with central air 
conditioning for year-round comfort. Don't miss the opportunity to make this your dream home!</p>
<h3>Location</h3>

<img src="map.png" alt="map" className="map-img" />
        </div>
        
        </>
    )
}

export default Properties;