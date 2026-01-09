import styled from "styled-components";
import mjsL from "../../assets/mjsL.jpg"; 

// Wrapper principal du footer avec fond dégradé et couleurs adaptées
const FooterWrapper = styled.footer`
  
  color: #6d2323;
  font-family: "Arial", sans-serif;
  padding: 80px 20px;
  position: relative;
  overflow: hidden;
 
`;

// Conteneur pour centrer le contenu
const FooterContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  position: relative;
  z-index: 1;
`;

// Section avec le logo et la description
const FooterBrand = styled.div`
  flex: 1;
  text-align: center;
  padding: 20px;
  opacity: 0;
  animation: fadeIn 1s forwards;
  animation-delay: 0.3s;

  @keyframes fadeIn {
    0% {
      opacity: 0;
    }
    100% {
      opacity: 1;
    }
  }
`;

// Logo avec effet de zoom
const FooterLogo = styled.img`
  width: 150px;
  height: auto;
  margin-bottom: 15px;
  transform: scale(1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: scale(1.1);
    box-shadow: 0px 0px 15px rgba(0, 0, 0, 0.1);
  }
`;

// Texte sous le logo
const FooterText = styled.p`
  margin-top: 10px;
  font-size: 14px;
  line-height: 1.6;
  color: #6d2323;
`;

// Section pour les icônes sociales avec effet de défilement
const FooterSocials = styled.div`
  margin-top: 15px;
  display: flex;
  justify-content: center;
  gap: 20px;
  opacity: 0;
  animation: fadeIn 1s forwards;
  animation-delay: 0.6s;
  transform: translateY(20px);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(0);
  }
`;

const SocialLink = styled.a`
  color: #6d2323;
  font-size: 24px;
  text-decoration: none;
  transition: color 0.3s ease, transform 0.3s ease;
  
  &:hover {
    color: #e5d0ac;
    transform: translateY(-5px);
  }
`;

// Colonnes pour les liens
const FooterLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  flex: 2;
  padding: 20px;
  opacity: 0;
  animation: fadeIn 1s forwards;
  animation-delay: 0.9s;
`;

// Chaque colonne de liens avec ombre douce
const FooterColumn = styled.div`
  flex: 1;
  padding: 20px;
  text-align: center;
  opacity: 0;
  animation: fadeIn 1s forwards;
  animation-delay: 1.2s;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.05);
  transition: box-shadow 0.3s ease;
  
  &:hover {
    box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.15);
  }
`;

// Titre de la colonne avec animation
const FooterTitle = styled.h5`
  font-size: 18px;
  margin-bottom: 15px;
  color: #6d2323;
  font-weight: bold;
  transition: color 0.3s ease;
  
  &:hover {
    color: #e5d0ac;
  }
`;

// Liste de liens dans chaque colonne
const FooterLinkList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

// Chaque lien avec survol amélioré
const FooterLink = styled.li`
  margin: 8px 0;
  font-size: 14px;
  color: #6d2323;
  transition: color 0.3s ease;
  
  a {
    color: inherit;
    text-decoration: none;
    transition: color 0.3s ease;

    &:hover {
      color: #e5d0ac;
    }
  }
`;

const Footer = () => {
  return (
    <FooterWrapper>
      <FooterContainer>
        {/* Logo et description */}
        <FooterBrand>
          <FooterLogo src={mjsL} alt="Ministère de la jeunesse et du sport" />
          <FooterText>
            نعمل من أجل تحسين العالم من خلال بناء هياكل أنيقة
          </FooterText>
          <FooterSocials>
            <SocialLink href="#" aria-label="Facebook">
              <i className="fab fa-facebook-f"></i>
            </SocialLink>
            <SocialLink href="#" aria-label="Instagram">
              <i className="fab fa-instagram"></i>
            </SocialLink>
            <SocialLink href="#" aria-label="Twitter">
              <i className="fab fa-twitter"></i>
            </SocialLink>
            <SocialLink href="#" aria-label="GitHub">
              <i className="fab fa-github"></i>
            </SocialLink>
            <SocialLink href="#" aria-label="YouTube">
              <i className="fab fa-youtube"></i>
            </SocialLink>
          </FooterSocials>
        </FooterBrand>

        {/* Colonnes de liens */}
        <FooterLinks>
          <FooterColumn>
            <FooterTitle>الحلول</FooterTitle>
            <FooterLinkList>
              <FooterLink><a href="#">التسويق</a></FooterLink>
              <FooterLink><a href="#">التحليلات</a></FooterLink>
              <FooterLink><a href="#">الأتمتة</a></FooterLink>
              <FooterLink><a href="#">التجارة</a></FooterLink>
              <FooterLink><a href="#">الرؤى</a></FooterLink>
            </FooterLinkList>
          </FooterColumn>
          <FooterColumn>
            <FooterTitle>الدعم</FooterTitle>
            <FooterLinkList>
              <FooterLink><a href="#">إرسال تذكرة</a></FooterLink>
              <FooterLink><a href="#">التوثيق</a></FooterLink>
              <FooterLink><a href="#">الدلائل</a></FooterLink>
            </FooterLinkList>
          </FooterColumn>
          <FooterColumn>
            <FooterTitle>الشركة</FooterTitle>
            <FooterLinkList>
              <FooterLink><a href="#">من نحن</a></FooterLink>
              <FooterLink><a href="#">المدونة</a></FooterLink>
              <FooterLink><a href="#">الوظائف</a></FooterLink>
              <FooterLink><a href="#">الصحافة</a></FooterLink>
            </FooterLinkList>
          </FooterColumn>
          <FooterColumn>
            <FooterTitle>القانون</FooterTitle>
            <FooterLinkList>
              <FooterLink><a href="#">شروط الخدمة</a></FooterLink>
              <FooterLink><a href="#">سياسة الخصوصية</a></FooterLink>
              <FooterLink><a href="#">الرخصة</a></FooterLink>
            </FooterLinkList>
          </FooterColumn>
        </FooterLinks>
      </FooterContainer>
    </FooterWrapper>
  );
};

export default Footer;
