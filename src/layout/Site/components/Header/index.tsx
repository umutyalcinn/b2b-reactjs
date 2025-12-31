import './style.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping, faClipboardList, faFileExcel, faGear, faMagnifyingGlass, faPenToSquare, faUser } from '@fortawesome/free-solid-svg-icons';

const Header = (props: any) => {

    return <div className="site-header">
        <div>
            <img alt="" width="150px" src="https://b2b.kappa-tr.com/assets/img/logo2.png"/>
        </div>
        <div>
            <a className='site-header-link' href="#">Boy</a>
            <a className='site-header-link' href="#">Girl</a>
            <a className='site-header-link' href="#">Man</a>
            <a className='site-header-link' href="#">Woman</a>
        </div>
        <div>
            <a className='site-header-link' href="#"><FontAwesomeIcon icon={faMagnifyingGlass}/></a>
            <a className='site-header-link' href="#"><FontAwesomeIcon icon={faUser}/></a>
            <a className='site-header-link' href="#"><FontAwesomeIcon icon={faFileExcel}/></a>
            <a className='site-header-link' href="#"><FontAwesomeIcon icon={faClipboardList}/></a>
            <a className='site-header-link' href="#"><FontAwesomeIcon icon={faPenToSquare}/></a>
            <a className='site-header-link' href="#"><FontAwesomeIcon icon={faGear}/></a>
            <a className='site-header-link' href="#"><FontAwesomeIcon icon={faCartShopping}/></a>
        </div>
    </div>
}

export default Header;
