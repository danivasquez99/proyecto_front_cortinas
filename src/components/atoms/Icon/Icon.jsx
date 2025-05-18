import './iconStyle.css'

import { ReactComponent as Search } from './search.svg'
import { ReactComponent as Heart } from './heart.svg'
import { ReactComponent as ArrowRight } from './arrowRight.svg'
import { ReactComponent as Info } from './info.svg'
import { ReactComponent as Flag } from './flag.svg'
import { ReactComponent as Logo } from './logo.svg'
import { ReactComponent as Menu } from './menu.svg'
import { ReactComponent as Noimage } from './no-image.svg'
import { ReactComponent as Colon } from './colon.svg'
import { ReactComponent as ExitIcon } from './exit.svg'
import { ReactComponent as CalendarIcon } from './calendar.svg'
import { ReactComponent as Stock } from './stock.svg'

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
}

const Icon = ({ type, size = '24px' }) => {
  // Depuración para ver los iconos disponibles
  //console.log('Iconos disponibles:', Object.keys(icons));
  //console.log('Tipo de icono solicitado:', type);

  const Component = icons[type]

  if (!Component) {
    console.error(`Icon type "${type}" not found in available icons:`, Object.keys(icons));
    return <span>Icon {type} not found</span>;
  }

  return <Component className="icon" style={{ '--icon-size': size }} />
}

export default Icon
