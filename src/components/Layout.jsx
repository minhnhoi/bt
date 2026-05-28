import Header from "./Header";
import Sidebar from "./Sidebar";

function Layout({ children }) {
  return (
    <div className="d-flex flex-column" style={{ minHeight: "100vh" }}>
      <Header />

      <div className="d-flex flex-grow-1">
        <Sidebar />

        <main
          className="flex-grow-1 bg-light p-4"
          style={{ overflowY: "auto" }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}

export default Layout;
