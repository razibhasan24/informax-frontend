import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SubmissionTable from "./components/SubmissionTable";

export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <main className="flex-grow-1">
        <SubmissionTable />
      </main>
      <Footer />
    </div>
  );
}
