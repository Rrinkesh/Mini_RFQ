import Header from "./Header";

export default function PageShell({ children }) {
  return (
    <>
      <Header />
      <main className="page">{children}</main>
      <footer>
        © {new Date().getFullYear()} Kypson <span>·</span> Simplifying packaging procurement
      </footer>
    </>
  );
}
