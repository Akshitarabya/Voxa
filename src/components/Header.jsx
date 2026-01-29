export default function Header({ language, setLanguage }) {
  return (
    <header className="bg-blue-600 text-white px-5 py-4 rounded-b-2xl shadow">
      <h1 className="text-xl font-bold tracking-wide">VOXA</h1>

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="mt-4 w-full rounded-lg px-3 py-2 text-sm text-gray-700"
      >
        <option value="hi">Hindi</option>
        <option value="fr">French</option>
        <option value="en">English</option>
        <option value="es">Spanish</option>
      </select>
    </header>
  );
}





