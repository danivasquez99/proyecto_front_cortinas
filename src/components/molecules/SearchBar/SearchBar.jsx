
import Input from "../../atoms/Input/Input";
import Button from "../../atoms/Button/Button";
const SearchBar = () => {
  return (
    <div className="d-flex align-items-center p-3">
      <Input
        type="text"
        placeholder="Buscar producto..."
        className="form-control me-2"
      />
      <Button variant="light" icon="search" text="Buscar" />
    </div>
  );
};

export default SearchBar;