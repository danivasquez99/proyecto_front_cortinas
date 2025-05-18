import classnames from 'classnames';
import MainMenu from '../../molecules/MainMenu/MainMenu'; 
import SearchBar from '../../molecules/SearchBar/SearchBar';
import './style.css';

const HeaderBar = ({ variant = 'light', search }) => {
  const iconSize = '20px';
    const headerClasses = classnames('headerBar', {
        dark: variant === 'dark',
        light: variant === 'light',
        search: search
    });

    return (
        <header className={headerClasses}>
            <MainMenu />
            {search && <SearchBar />}
        </header>
    );
};

export default HeaderBar;
