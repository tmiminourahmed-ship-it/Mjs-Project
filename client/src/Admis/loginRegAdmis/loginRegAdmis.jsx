import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { keyframes } from 'styled-components';
import flag from '../../assets/mjsL.jpg';

const fadeIn = keyframes`
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
`;

const scaleEffect = keyframes`
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
`;

export const AuthContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100%;
`;

export const LeftSide = styled.div`
  width: 60%;
  background: #6d2323;
  height: 100vh;
  margin-right: 100px;
  padding: 70px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  animation: ${fadeIn} 1s ease-out;
  border-radius: 0px 300px 300px 0px;
`;

const LeftSideContent = styled.div`
  text-align: center;
  direction: rtl;
  line-height: 1.8;
  animation: ${fadeIn} 1s ease-out;
  padding: 25px;
  border-radius: 20px;
  width: 85%;
`;

const LeftSideTitle = styled.h2`
  font-size: 26px;
  color: #fff;
  margin-bottom: 12px;
  font-weight: bold;
`;

const LeftSideText = styled.p`
  text-align: right;
  font-size: 18px;
  color: #f1f1f1;
  margin-bottom: 25px;
`;

const LeftSideIcon = styled.i`
  font-size: 42px;
  color: #706147;
  margin-top: 15px;
  display: block;
  cursor: pointer;
  transition: transform 0.3s ease-in-out, color 0.3s ease-in-out;

  &:hover {
    transform: scale(1.2);
    color: #706147;
  }
`;

const Logo = styled.img`
  position: absolute;
  top: 20px;
  right: 20px;
  width: 100px;
  height: auto;
`;

export const Title = styled.h1`
  margin-bottom: 30px;
  color: #333;
  font-size: 40px;
`;

export const AuthFormContainer = styled.div`
  padding: 30px;
  border-radius: 10px;
  text-align: center;
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-right: 100px;
`;

export const Input = styled.input`
  width: 100%;
  height: 50px;
  padding: 10px;
  margin-bottom: 20px;
  font-size: 16px;
  border: 1px solid #ddd;
  border-radius: 6px;
  background-color: #f8f9fa;
  box-sizing: border-box;

  &:focus {
    border-color: #e5d0ac;
    outline: none;
  }
`;

export const Select = styled.select`
  width: 100%;
  padding: 12px;
  margin-bottom: 20px;
  font-size: 16px;
  border: 1px solid #ddd;
  border-radius: 6px;
  background-color: #f8f9fa;
  box-sizing: border-box;

  &:focus {
    border-color: #e5d0ac;
    outline: none;
  }
`;

export const Button = styled.button`
  width: 100%;
  padding: 12px;
  margin-top: 10px;
  background: #a94a4a;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 18px;
  cursor: pointer;
  transition: all 0.3s ease-in-out;

  &:hover {
    animation: ${scaleEffect} 0.3s ease-out;
  }

  &:active {
    transform: scale(0.98);
    box-shadow: 0px 2px 6px rgba(0, 0, 0, 0.2);
  }
`;

export const Message = styled.div`
  margin-top: 15px;
  padding: 10px;
  border-radius: 5px;
  color: ${(props) => (props.success ? 'green' : 'red')};
  background: ${(props) => (props.success ? '#d4edda' : '#f8d7da')};
  border: ${(props) => (props.success ? '1px solid #c3e6cb' : '1px solid #f5c6cb')};
`;

export const ToggleButton = styled.button`
  background: none;
  border: none;
  color: #007bff;
  margin-top: 15px;
  cursor: pointer;
  font-size: 14px;
  text-decoration: underline;

  &:hover {
    color: #0056b3;
  }
`;

const AuthForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    idAdmis: '',
    state: '',
    name: '',
    password: '',
  });

  const [message, setMessage] = useState('');
  const [isRegistering, setIsRegistering] = useState(false); // Par défaut, on commence par le login

  const stateEnum = [
    'أريانة',
    'باجة',
    'بن عروس',
    'بنزرت',
    'قابس',
    'قفصة',
    'جندوبة',
    'القيروان',
    'القصرين',
    'قبلي',
    'الكاف',
    'مدنين',
    'المهدية',
    'منوبة',
    'المنستير',
    'نابل',
    'صفاقس',
    'سيدي بوزيد',
    'سليانة',
    'سوسة',
    'تطاوين',
    'توزر',
    'تونس',
    'زغوان',
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isRegistering) {
      // Si on est en mode inscription, enregistrez l'utilisateur
      try {
        const response = await axios.post('http://localhost:9000/api/admis/register', formData, {
          headers: { 'Content-Type': 'application/json' },
        });
        setMessage('تم التسجيل بنجاح، سجل الدخول الآن');
        setIsRegistering(false); // Revenir au formulaire de connexion
      } catch (error) {
        setMessage(error.response?.data?.message || 'حدث خطأ أثناء التسجيل');
      }
    } else {
      // Sinon, essayez de vous connecter
      try {
        const loginResponse = await axios.post(
          'http://localhost:9000/api/admis/login',
          {
            idAdmis: formData.idAdmis,
            password: formData.password,
          },
          {
            headers: { 'Content-Type': 'application/json' },
          }
        );
        const { id, idAdmis, state, name } = loginResponse.data.user;
        navigate('/AdmisPann', { state: { userInfo: { id, idAdmis, state, name } } });
      } catch (loginError) {
        if (loginError.response?.data?.message === 'Utilisateur non trouvé') {
          setMessage('Utilisateur non trouvé. Veuillez vous inscrire.');
          setIsRegistering(true); // Basculez vers l'inscription
        } else {
          setMessage(loginError.response?.data?.message || 'Erreur de connexion');
        }
      }
    }
  };

  const toggleForm = () => {
    setIsRegistering(!isRegistering);
    setMessage(''); // Réinitialiser le message d'erreur
  };

  return (
    <AuthContainer>
      <LeftSide>
        <Logo src={flag} alt="Logo Ministère" />
        <LeftSideContent>
          <LeftSideTitle>مرحبًا بك في موقعنا</LeftSideTitle>
          <LeftSideText>
            يؤدي الإداريون في وزارة الشباب والرياضة دورًا حيويًا في تطوير وتنفيذ السياسات الرياضية والشبابية على المستوى
            الوطني. من خلال إدارة الموارد، تنسيق المشاريع، والإشراف على الأنشطة، يساهمون في تعزيز الرياضة، دعم المواهب
            الشابة، وتحقيق التنمية المستدامة في القطاع. كما يسهرون على تحسين البنية التحتية الرياضية، تنظيم الفعاليات
            الوطنية والدولية، وضمان تنفيذ البرامج التي تهدف إلى تمكين الشباب وتعزيز مشاركتهم الفعالة في المجتمع.
          </LeftSideText>
          <LeftSideIcon className="fas fa-arrow-left" onClick={() => navigate('/')} />
        </LeftSideContent>
      </LeftSide>

      <AuthFormContainer>
        <Title>{isRegistering ? 'التسجيل' : 'تسجيل الدخول'}</Title>
        <form onSubmit={handleSubmit}>
          {isRegistering ? (
            <>
              <Input
                type="text"
                name="idAdmis"
                placeholder="المعرف الوحيد"
                value={formData.idAdmis}
                onChange={handleChange}
                required
              />
              <Select name="state" value={formData.state} onChange={handleChange} required>
                <option value="" disabled>
                  اختر الولاية
                </option>
                {stateEnum.map((state, index) => (
                  <option key={index} value={state}>
                    {state}
                  </option>
                ))}
              </Select>
              <Input
                type="text"
                name="name"
                placeholder="اسم الموظف"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <Input
                type="password"
                name="password"
                placeholder="كلمة المرور"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </>
          ) : (
            <>
              <Input
                type="text"
                name="idAdmis"
                placeholder="المعرف الوحيد"
                value={formData.idAdmis}
                onChange={handleChange}
                required
              />
              <Input
                type="password"
                name="password"
                placeholder="كلمة المرور"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </>
          )}
          <Button type="submit">{isRegistering ? 'سجل' : 'تسجيل الدخول'}</Button>
        </form>

        {message && <Message success={message.includes('نجاح')}>{message}</Message>}

        <ToggleButton onClick={toggleForm}>
          {isRegistering ? 'هل لديك حساب؟ تسجيل الدخول' : 'ليس لديك حساب؟ سجل'}
        </ToggleButton>
      </AuthFormContainer>
    </AuthContainer>
  );
};

export default AuthForm;