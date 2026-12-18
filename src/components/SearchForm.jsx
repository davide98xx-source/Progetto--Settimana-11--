import { useState } from "react";
import { Form, InputGroup } from "react-bootstrap";

const SearchForm = () => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // la navigazione verso /search?q=... la colleghiamo al prossimo step
  };

  return (
    <Form onSubmit={handleSubmit} className="search-form">
      <InputGroup>
        <InputGroup.Text>
          <i className="bi bi-search"></i>
        </InputGroup.Text>
        <Form.Control
          type="search"
          placeholder="Cerca brani o artisti"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </InputGroup>
    </Form>
  );
};

export default SearchForm;