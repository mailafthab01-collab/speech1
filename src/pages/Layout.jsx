export default function Layout({ children, className = '' }) {
  return (
    <div className={`min-h-screen w-full bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 ${className}`}>
      {children}
    </div>
  );
}