import Link from "next/link";

const Button = ({ btnUrl = "/", btnText, variant, btnIcons, target }) => {
  return (
    <Link href={btnUrl} passHref legacyBehavior>
      <a
        className={variant}
        target={target || "_self"}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
      >
        <span>{btnText}</span>
        {btnIcons && <i>{btnIcons}</i>}
      </a>
    </Link>
  );
};

export default Button;
