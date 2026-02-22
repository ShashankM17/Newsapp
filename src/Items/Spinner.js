import react from 'react-dom';
import loader from './Ajax-loader.gif';
//newsapp\public\loading.webp
function Spinner(props) {
    return(
    <div className="text-center">
     <img src={loader}/>
</div>


    )
    
}
export default Spinner;