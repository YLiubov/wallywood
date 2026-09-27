import { FooterTitle, FooterWrapper } from "./Footer.styled";

function Footer() {
  return (
    <FooterWrapper>
      <div>
        <FooterTitle>WALLYWOOD</FooterTitle>
        <div>Øster Uttrupvej 1</div>
        <div>9000 Aalborg</div>
      </div>
      <div>
        <div>CVR: 12345678</div>
        <div>MAIL: info@wallywood.dk</div>
        <div>MOBIL: +45 9812 3456</div>
      </div>
    </FooterWrapper>
  );
}

export default Footer;
