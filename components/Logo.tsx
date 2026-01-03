import Image from "next/image";
import Link from "next/link";
import { AnchorHTMLAttributes, FC } from "react";

interface LogoProps extends AnchorHTMLAttributes<HTMLAnchorElement> {}

const Logo: FC<LogoProps> = ({ ...props }) => {
  return (
    <Link href="/" {...props}>
      <Image
        src="/logo.png"
        alt="logo"
        width={80}
        height={24}
        className="w-28 object-contain sm:block"
        priority
      />
    </Link>
  );
};

export default Logo;
