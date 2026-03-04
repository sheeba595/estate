import "./Buy.css";

const Buy=()=>{
    return(
        <>
              <h1>Buy or Rent</h1>
        <div className="buy">
      
            <div className="rent">
                <img src="/rent1.jpg" alt="rent" className="rent-img" />
                <p className="black">Buy</p>
                <p className="grey">Find your perfect home to buy</p>
            </div>
            <div className="rent">
                   <img src="/rent2.jpg" alt="rent" className="rent-img" />
                <p className="black">Rent</p>
                <p className="grey">Explore rental properties in your area</p>
            </div>
             
        </div>
        </>
    )
}

export default Buy;