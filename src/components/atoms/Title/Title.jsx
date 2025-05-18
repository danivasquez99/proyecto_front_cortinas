import './style.css'

const Title = ({ level, text }) => {
  const Tag = level || 'h2'; // fallback por si no se define
  return <Tag className={`atom-title ${level}`}>{text}</Tag>;
};

export default Title;
