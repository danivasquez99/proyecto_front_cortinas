<<<<<<< HEAD
import './style.css'
import Title from '../../atoms/Title/Title'

const TitleHeader = ({ title, subtitle }) => {
    return (
        <header>
            <Title level="h2" text={title}>{title}</Title>
            {subtitle && <p>{subtitle}</p>}
        </header>
    )
}

export default TitleHeader
=======
import Title from '../../atoms/Title/Title';

const TitleHeader = ({ title, subtitle }) => {
  return (
    <header>
      <Title level="h2" text={title}>{title}</Title>
      {subtitle && (
        <p className="text-uppercase small mt-0 mb-2">{subtitle}</p> // Bootstrap classes
      )}
    </header>
  );
};

export default TitleHeader;
>>>>>>> dev
