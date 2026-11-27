const Button = ({ text }: { text: string }) => {
  return (
    <span className="btn-primary inline-block px-3 py-[6px] md:px-6 md:py-3 rounded-[32px] text-base cursor-pointer">
      {text}
    </span>
  );
};

export default Button;
