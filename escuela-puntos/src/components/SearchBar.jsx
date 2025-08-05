import React from 'react';
import { Form, FormControl, InputGroup, Button } from 'react-bootstrap';
import { FaSearch, FaTimes } from 'react-icons/fa'; 

function SearchBar({ searchTerm, onSearchChange, onClearSearch, placeholder = "Buscar..." }) {
  return (
    <Form className="mb-4">
      <InputGroup>
        <FormControl
          type="text"
          placeholder={placeholder}
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label={placeholder}
        />
        {searchTerm && ( 
          <Button variant="outline-secondary" onClick={onClearSearch} aria-label="Limpiar búsqueda">
            <FaTimes />
          </Button>
        )}
        <Button variant="primary" aria-label="Buscar">
          <FaSearch />
        </Button>
      </InputGroup>
    </Form>
  );
}

export default SearchBar;