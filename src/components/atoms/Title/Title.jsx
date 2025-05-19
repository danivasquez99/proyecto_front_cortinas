import './style.css'

const Title = ({ level, text }) => {
<<<<<<< HEAD
    return (
        <>
            {level === 'h1' && <h1>{text}</h1>}
            {level === 'h2' && <h2>{text}</h2>}
            {level === 'h3' && <h3>{text}</h3>}
        </>
    )
}

export default Title
=======
  const Tag = level || 'h2'; // fallback por si no se define
  return <Tag className={`atom-title ${level}`}>{text}</Tag>;
};

export default Title;
>>>>>>> dev
