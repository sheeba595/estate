import "./buy_prop.css"


const Buy_prop=()=>{
    return(

        
        <>
        <br /><br />
<h1 style={{ marginRight: "600px" }}>Buy Properties</h1>           <div className="buy-prop">
         
            <p className="cen">Explore a wide range of properties available for purchase in your desired location</p>
            
          <input id="city" type="text" placeholder="  Q  City,neighbourhood,address,agent name" />
       <div className="select">
        <select name="" id="">
            <option value="">Price</option>
        </select>
        <select name="" id="">
            <option value="">Bed</option>
        </select>
        <select name="" id="">
            <option value="">Bath</option>
        </select>
        <select name="" id="">
            <option value="">More Filters</option>
        </select>
       </div>
           </div>
        
        <div className="buy-images">
            <div className="buy-img">
                <img src="Depth 7, Frame 14.jpg" alt="img-buy" className="img-buy"/>
                <p>Charming 3-Bedroom Home in Willow 
Creek</p>  <p className="grey">$450,000 · 3 beds · 2 baths · 1,800 sqft</p>
            </div>
            <div className="buy-img">
                <img src="Depth 7, Frame 15.jpg"alt="img-buy" className="img-buy" />
                <p>Modern 2-Bedroom Apartment in 
Downtown</p> <p className="grey">$320,000 · 2 beds · 2 baths · 1,200 sqft</p>
            </div>
            <div className="buy-img">
                <img src="Depth 7, Frame 16(1).jpg" alt="img-buy" className="img-buy" />
                <p>Spacious 4-Bedroom Family House in 
Green Meadows</p> <p className="grey">$680,000 · 4 beds · 3 baths · 2,500 sqft</p>
            </div>
            <div className="buy-img">
                <img src="Depth 7, Frame 17.jpg"alt="img-buy" className="img-buy" />
                <p>Cozy 1-Bedroom Condo in Lakeside</p>   <p className="grey">$210,000 · 1 bed · 1 bath · 750 sqft</p>
            </div>
        </div><br /><br />
        
        <div class="pagination">
    <button class="arrow" >&#10094;</button>

    <button class="page one" >1</button>
    <button class="page" >2</button>
    <button class="page" >3</button>
    <button class="page" >4</button>
    <button class="page" >5</button>

    <button class="arrow" >&#10095;</button>
  </div><br /><br />
        </>
    )
}


export default Buy_prop;    