import "./Properties.css";

const Properties=()=>{
    return(
        <>
        <br />
        <div className="section-2">
            <h1>Featured Properties</h1>
            <div className="property">
                <div className="prop">
                    <img src="/prop1.jpg" alt="prop" className="prop-img" />
                    <p className="black">Luxury Home in the Hills</p>
                    <p className="grey">5 beds • 4 baths • 4,500 sq ft</p>
                </div>
                <div className="prop">
                       <img src="/prop2.jpg" alt="prop" className="prop-img" />
                    <p className="black">Cozy Apartment in the City</p>
                      <p className="grey">2 beds • 2 baths • 1,200 sq ft</p>
                </div>
                <div className="prop">
                       <img src="/prop3.jpg" alt="prop" className="prop-img" />
                    <p className="black">Family House with a Garden
</p>
                      <p className="grey">4 beds • 3 baths • 2,800 sq ft</p>
                </div>
            </div>
        </div>
        </>
    )
}
export default Properties;