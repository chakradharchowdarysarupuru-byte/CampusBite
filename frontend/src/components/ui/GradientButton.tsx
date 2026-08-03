type Props = {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
};

function GradientButton({
  children,
  onClick,
  type = "button",
}: Props) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 px-6 py-3 font-bold text-white shadow-lg transition duration-300 hover:scale-105 hover:shadow-2xl"
    >
      {children}
    </button>
  );
}

export default GradientButton;