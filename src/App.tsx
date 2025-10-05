import Message from './Message';
import {useState } from "react";
function App(){
// return <div><Message></Message></div>
const [showtext, Setshowtext] = useState(false);
  const handleClick = () => {
    Setshowtext(true);
  };
    return (
      <div>
            <button onClick={handleClick}> Show Message</button>
            {showtext && <p>hii</p>}
      </div>
    );
}
export default App;