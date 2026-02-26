// Header.jsx
export default function Header() {
  return (
    <header>
      <h1>BurnerScale App</h1>
      <nav>
        <a href="/home">Home</a>
        <a href="/about">About</a>
        {/* The bug is on the next line! */}
        <a href="/sign-in" className="login-button">Login</a> 
      </nav>
    </header>
  );
}
