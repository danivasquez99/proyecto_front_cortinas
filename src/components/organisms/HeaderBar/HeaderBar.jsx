import classnames from 'classnames';
import MainMenu from '../../molecules/MainMenu/MainMenu'; 
import SearchBar from '../../molecules/SearchBar/SearchBar';

const HeaderBar = ({ variant = 'light', search }) => {
    const headerClasses = classnames('d-flex align-items-center border-bottom px-3 py-2', {
        'bg-dark text-white': variant === 'dark',
        'bg-light text-dark': variant === 'light',
    });

    return (
        <header className={headerClasses}>
            <MainMenu />
            {search && <div className="ms-auto"><SearchBar /></div>}
        </header>
    );
};

export default HeaderBar;
