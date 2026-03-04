
import "./Rent.css"
const Rent=()=>{
    return (
        <><br /><br />
          <h1>Rent a Home</h1>
       <div className="rent">
       
          <input id="city" type="text" placeholder="  Q  City,neighbourhood,address,agent name" />
        <div className="select">  <select name="" id="">
            <option value="">Rent</option>
        </select>
          <select name="" id="">
            <option value="">All Filters</option>
            </select>
            </div>
          <h2>Homes for rent</h2>
          <div className="houses">
            <div className="house">
                <img src="f1.png" alt="house-img" className="house-img" />
                <p>Cozy Apartment in Downtown</p>
                <p className="grey">2 beds · 2 baths · 1,200 sq ft</p>
            </div>
            <div className="house">  
                  <img src="f2.png" alt="house-img" className="house-img" />
                  <p>Modern Loft in Arts District</p>
                  <p className="grey">1 bed · 1 bath · 800 sq ft</p>
            </div>
            <div className="house">
                    <img src="f3.png" alt="house-img" className="house-img" />
                    <p>Spacious House in Suburbs</p>
                    <p className="grey">4 beds · 3 baths · 2,500 sq ft</p>
            </div>
            <div className="house">
                    <img src="f4.png" alt="house-img" className="house-img" />
                    <p>Charming Studio in Historic Area</p>
                    <p className="grey">1 bed · 1 bath · 600 sq ft</p>
            </div>
            <div className="house">
                    <img src="f5.png" alt="house-img" className="house-img" />
                    <p>Luxury Condo with City Views</p>
                    <p className="grey">2 beds · 2 baths · 1,500 sq ft</p>
            </div>
            <div className="house">
                    <img src="f6.png" alt="house-img" className="house-img" />
                    <p>Townhouse with Garden</p>
                    <p className="grey">3 beds · 2 baths · 1,800 sq ft</p>
            </div>
          </div>


        <div class="pagination">
    <button class="arrow" >&#10094;</button>

    <button class="page one" >1</button>
    <button class="page" >2</button>
    <button class="page" >3</button>
    <button class="page" >4</button>
    <button class="page" >5</button>

    <button class="arrow" >&#10095;</button>
  </div>

       </div>
        
        </>
    )
}

export default Rent;