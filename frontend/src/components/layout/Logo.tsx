import logoUrl from "@/assets/logo.png";
import logoHorizontalUrl from "@/assets/logo_horizontal.png";

interface IProps {
  horizontal?: boolean;
  className?: string;
}

const Logo = ({ horizontal, className }: IProps) => {
  return <img className={className} src={horizontal ? logoHorizontalUrl : logoUrl} alt="Logo" />;
};

export default Logo;
