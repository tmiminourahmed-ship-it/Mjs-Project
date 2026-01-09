import React, { useEffect, useState } from "react";
import styled from "styled-components";
import axios from "axios";

const PageContainer = styled.div`
  position: relative;
  top: 60px;
  min-height: 100vh;
  padding: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Title = styled.h1`
  color: #6d2323;
  margin-bottom: 20px;
  font-size: 28px;
`;

const Container = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  padding: 20px;
  justify-items: center;
  width: 100%;
  max-width: 1200px;
`;

const Card = styled.div`
  background: white;
  padding: 20px;
  width: 100%;
  max-width: 350px;
  border-radius: 10px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.15);
  text-align: center;
  transition: transform 0.3s ease-in-out;

  &:hover {
    transform: translateY(-8px);
  }
`;

const Name = styled.h2`
  color: #6d2323;
  margin-bottom: 10px;
  font-size: 20px;
`;

const Info = styled.p`
  color: #333;
  margin: 5px 0;
  font-size: 14px;
`;

const SearchBar = styled.input`
  width: 100%;
  max-width: 500px;
  padding: 12px;
  margin: 20px 0;
  border-radius: 8px;
  border: 1px solid #6d2323;
  font-size: 16px;
  background-color: #fff;
  color: #6d2323;
`;

 

const ContactPage = () => {
  const [contacts, setContacts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [contactsPerPage] = useState(6);

  useEffect(() => {
    axios
      .get("http://localhost:9000/api/contact/contacts")
      .then((response) => {
        setContacts(response.data);
      })
      .catch((error) => {
        console.error("Erreur de chargement des contacts", error);
      });
  }, []);

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
  };

  const filteredContacts = contacts.filter((contact) =>
    `${contact.firstname} ${contact.lastname}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  const indexOfLastContact = currentPage * contactsPerPage;
  const indexOfFirstContact = indexOfLastContact - contactsPerPage;
  const currentContacts = filteredContacts.slice(
    indexOfFirstContact,
    indexOfLastContact
  );

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <PageContainer>
      <Title> اقتراحات و أستفسرات المستثمرين    </Title>
      <SearchBar
        type="text"
        placeholder="Rechercher un contact..."
        value={searchTerm}
        onChange={handleSearch}
      />
      <Container>
        {currentContacts.map((contact) => (
          <Card key={contact._id}>
            <Name>{contact.firstname} {contact.lastname}</Name>
            <Info><strong>Email:</strong> {contact.email}</Info>
            <Info><strong>Téléphone:</strong> {contact.phone}</Info>
            <Info><strong>Message:</strong> {contact.message}</Info>
          </Card>
        ))}
      </Container>
      
    </PageContainer>
  );
};

export default ContactPage;
