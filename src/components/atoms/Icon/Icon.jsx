<<<<<<< HEAD
import { ReactComponent as Search } from './search.svg'
import { ReactComponent as Heart } from './heart.svg'
import { ReactComponent as ArrowRight } from './arrowRight.svg'
import { ReactComponent as Info } from './info.svg'
import { ReactComponent as Flag } from './flag.svg'
import { ReactComponent as Logo } from './logo.svg'
import { ReactComponent as Menu } from './menu.svg'

const Icon = ({ type }) => {
    return (
        <>
            {type === 'search' && <Search />}
            {type === 'heart' && <Heart />}
            {type === 'arrowRight' && <ArrowRight />}
            {type === 'info' && <Info />}
            {type === 'flag' && <Flag />}
            {type === 'logo' && <Logo />}
            {type === 'menu' && <Menu />}
        </>
    )
}

export default Icon
=======
// Icon.jsx
import './iconStyle.css';

import { ReactComponent as Search } from './search.svg';
import { ReactComponent as Heart } from './heart.svg';
import { ReactComponent as ArrowRight } from './arrowRight.svg';
import { ReactComponent as Info } from './info.svg';
import { ReactComponent as Flag } from './flag.svg';
import { ReactComponent as Logo } from './logo.svg';
import { ReactComponent as Menu } from './menu.svg';
import { ReactComponent as Noimage } from './no-image.svg';
import { ReactComponent as Colon } from './colon.svg';
import { ReactComponent as ExitIcon } from './exit.svg';
import { ReactComponent as CalendarIcon } from './calendar.svg';
import { ReactComponent as Stock } from './stock.svg';
import { ReactComponent as Edit } from './edit.svg';
import { ReactComponent as Trash } from './trash.svg';

const icons = {
  search: Search,
  heart: Heart,
  arrowRight: ArrowRight,
  info: Info,
  flag: Flag,
  logo: Logo,
  menu: Menu,
  noImage: Noimage,
  colon: Colon,
  exitIcon: ExitIcon,
  calendar: CalendarIcon,
  stock: Stock,
  edit: Edit,
  trash: Trash,
};

const Icon = ({ type, size = '24px' }) => {
  const Component = icons[type];

  if (!Component) {
    console.error(`Icon type "${type}" not found in available icons:`, Object.keys(icons));
    return <span>Icon {type} not found</span>;
  }

  return <Component className="app-icon" style={{ '--icon-size': size }} />;
};

export default Icon;
>>>>>>> dev
