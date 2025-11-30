import Image from 'next/image';

const Logo = ({ className, ...props }: { className?: string }) => (
  <Image
    src="https://i.ibb.co/sJN5FxCR/logo-al-mukrimin-Fix-trans.png"
    alt="Logo Yapic Al-Mukrimin"
    width={120}
    height={120}
    className={className}
    {...props}
  />
);

export default Logo;
