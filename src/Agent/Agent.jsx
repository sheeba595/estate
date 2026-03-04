
import './Agent.css'
const Agent=()=>{

   return(
    <><br /><br />
      <h1>Find an agent</h1>
     <div className="agent">
      
          <input id="city" type="text" placeholder="  Q  City,neighbourhood,address,agent name" />
         <h2>Find an agent by name</h2>
         <input type="text" placeholder="Agent name" />
         <h2>Browse agents by location</h2>
         <input type="text" placeholder="Select State" /> 
         <input type="text" placeholder="Select Country" />
        
    </div>
   <h2 className='h2'>Featured agents</h2>
    <div className="images">
      
        <div className="img">
            <img src="a1.png" alt="agent-profile" className='agent-img' />
            <p>Ethan Carter</p>
            <p className="grey">10 years of experience</p>
        </div>
        <div className="img">
                        <img src="a2.png" alt="agent-profile" className='agent-img' />
<p>Sophia Bennett</p>            <p className="grey">8 years of experience</p>

        </div>
        <div className="img">
                        <img src="a3.png" alt="agent-profile" className='agent-img' />
<p>Liam Harper</p>            <p className="grey">12 years of experience</p>

        </div>
        <div className="img">
                        <img src="a4.png" alt="agent-profile" className='agent-img' />
<p>Olivia Hayes</p>            <p className="grey">6 years of experience</p>

        </div>
        <div className="img">
                        <img src="a5.png" alt="agent-profile" className='agent-img' />
<p>Noah Foster</p>            <p className="grey">9 years of experience</p>

        </div>
        <div className="img">
                        <img src="a6.png" alt="agent-profile" className='agent-img' />
<p>Ava Morgan</p>            <p className="grey">7 years of experience</p>

        </div>
    </div>
    </>
   )
}

export default Agent;