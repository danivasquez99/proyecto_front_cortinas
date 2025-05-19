import classnames from 'classnames';
<<<<<<< HEAD
import Icon from '../../atoms/Icon/Icon';
import SearchBar from '../../molecules/SearchBar/SearchBar';
import './style.css';

const HeaderBar = ({ variant = 'light', search }) => {

    const headerClasses = classnames('headerBar', {
        dark: variant === 'dark',
        light: variant === 'light',
        search: search
=======
import MainMenu from '../../molecules/MainMenu/MainMenu'; 
import SearchBar from '../../molecules/SearchBar/SearchBar';

const HeaderBar = ({ variant = 'light', search }) => {
    const headerClasses = classnames('d-flex align-items-center border-bottom px-3 py-2', {
        'bg-dark text-white': variant === 'dark',
        'bg-light text-dark': variant === 'light',
>>>>>>> dev
    });

    return (
        <header className={headerClasses}>
<<<<<<< HEAD
            <Icon type="menu" />
            {search && <SearchBar />}
=======
            <MainMenu />
            {search && <div className="ms-auto"><SearchBar /></div>}
>>>>>>> dev
        </header>
    );
};

export default HeaderBar;
