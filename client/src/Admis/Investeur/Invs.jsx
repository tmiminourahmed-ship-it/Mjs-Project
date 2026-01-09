import React, { useEffect, useState } from "react";
import axios from "axios";
import styled from "styled-components";

const Container = styled.div`
  width: 80%;
  margin: auto;
  text-align: center;
  font-family: 'Arial', sans-serif;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
`;

const Th = styled.th`
  background-color: #6d2323;
  color: #e5d0ac;
  padding: 12px;
  font-size: 1.1em;
  font-weight: 600;
  text-align: left;
  border-top: 2px solid #6d2323;
  border-bottom: 2px solid #6d2323;
  transition: background-color 0.3s ease;
  &:hover {
    background-color: #e5d0ac;
    color: #6d2323;
  }
`;

const Td = styled.td`
  padding: 10px;
  border-bottom: 1px solid #ddd;
  font-size: 1em;
  color: #333;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #f4f4f4;
  }
`;

const Button = styled.button`
  background-color: ${(props) => (props.danger ? "#6d2323" : "#28a745")};
  color: white;
  border: none;
  padding: 10px 15px;
  margin: 5px;
  cursor: pointer;
  border-radius: 5px;
  font-size: 1em;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover {
    opacity: 0.8;
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.98);
  }
`;

const AdminUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token"); // Récupérer le token stocké après connexion
      if (!token) {
        console.error("Token غير موجود. يرجى تسجيل الدخول.");
        return;
      }

      const response = await axios.get("http://localhost:9000/api/auth/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUsers(response.data);
    } catch (error) {
      console.error("خطأ أثناء جلب المستخدمين", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token"); // Récupérer le token
      if (!token) {
        console.error("Token غير موجود. يرجى تسجيل الدخول.");
        return;
      }

      await axios.delete(`http://localhost:9000/api/auth/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`, // Ajouter le token
        },
      });

      setUsers(users.filter(user => user._id !== id));
    } catch (error) {
      console.error("خطأ أثناء حذف المستخدم", error);
    }
  };

  return (
    <Container>
      <h2>قائمة المستخدمين</h2>
      <Table>
        <thead>
          <tr>
            <Th>المعرف الوحيد</Th>
            <Th>اسم المستخدم</Th>
            <Th>البريد الإلكتروني</Th>
            <Th>تاريخ الميلاد</Th>
            <Th>الولاية</Th>
            <Th>الإجراءات</Th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user._id}>
              <Td>{user.idUser}</Td>
              <Td>{user.username}</Td>
              <Td>{user.email}</Td>
              <Td>{user.dateOfBirth}</Td>
              <Td>{user.state}</Td>
              <Td>
                <Button danger onClick={() => handleDelete(user._id)}>حذف</Button>
              </Td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default AdminUsers;
