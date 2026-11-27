import { getCurrentUser } from "../lib/auth";

export async function Navbar() {
  const user = await getCurrentUser();

  return (
    <nav className="bg bg-gray-800 text-white p-4">
      <ul className="flex space-x-4">
        <li>
          <a href="/Home-page" className="hover:text-gray-400">
            Home
          </a>
        </li>
        <li>
          <a href="/CV-page" className="hover:text-gray-400">
            CV
          </a>
        </li>
        <li>
          <a href="/blog" className="hover:text-gray-400">
            Blog
          </a>
        </li>
        <li className="ml-auto">
          {user ? <span>{user}</span> : <a href="/Login">Login</a>}
        </li>
      </ul>
    </nav>
  );
}
