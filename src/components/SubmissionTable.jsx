import React, { useEffect, useState } from "react";
import { Card, Container, Table, Spinner, Button, Form, Pagination } from "react-bootstrap";
import api from "../api";
import SubmissionForm from "./SubmissionForm";

export default function SubmissionTable() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  const [query, setQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);

  // pagination
  const [page, setPage] = useState(1);
  const perPage = 6;

  const fetchList = async () => {
    setLoading(true);
    setErr(null);
    try {
      const res = await api.get("/submissions");
      // expecting res.data.data array
      setRecords(res.data.data || []);
    } catch (error) {
      console.error(error);
      setErr("Unable to load data. Check API or CORS.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  // Create or Update handler
  const handleSave = async (formData) => {
    try {
      if (editing) {
        await api.put(`/submissions/${editing.id}`, formData);
      } else {
        await api.post(`/submissions`, formData);
      }
      await fetchList();
      setShowModal(false);
      setEditing(null);
    } catch (error) {
      console.error(error);
      alert("Save failed. See console.");
      throw error;
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure to delete this record?")) return;
    try {
      await api.delete(`/submissions/${id}`);
      await fetchList();
    } catch (error) {
      console.error(error);
      alert("Delete failed. See console.");
    }
  };

  // filter
  const filtered = records.filter(
    (r) =>
      r.name?.toLowerCase().includes(query.toLowerCase()) ||
      r.email?.toLowerCase().includes(query.toLowerCase())
  );

  // pagination calc
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const slice = filtered.slice((page - 1) * perPage, page * perPage);

  useEffect(() => {
    if (page > totalPages) setPage(1);
  }, [filtered.length, totalPages, page]);

  return (
    <Container className="my-5">
      <Card className="card-rounded border-0">
        <Card.Header className="d-flex justify-content-between align-items-center text-white" style={{ background: "linear-gradient(90deg,#007bff 0%, #6610f2 100%)" }}>
          <h5 className="m-0">📋 Submissions</h5>
          <Button variant="light" onClick={() => { setEditing(null); setShowModal(true); }}>+ Add New</Button>
        </Card.Header>

        <Card.Body>
          <div className="d-flex flex-column flex-md-row justify-content-between mb-3 gap-2">
            <Form.Control placeholder="Search by name or email..." value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} />
            <div>
              <Button variant="outline-secondary" className="me-2" onClick={fetchList}>Refresh</Button>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <Spinner animation="border" />
              <div className="mt-2">Loading...</div>
            </div>
          ) : err ? (
            <div className="text-center text-danger py-4">{err}</div>
          ) : (
            <>
              <Table hover responsive className="align-middle">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>NAME</th>
                    <th>EMAIL</th>
                    <th>MESSAGE</th>
                    <th>SUBMITTED AT</th>
                    <th>ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {slice.length ? slice.map((r, idx) => (
                    <tr key={r.id}>
                      <td>{(page - 1) * perPage + idx + 1}</td>
                      <td>{r.name}</td>
                      <td>{r.email}</td>
                      <td style={{ maxWidth: 300, whiteSpace: "pre-wrap" }}>{r.message}</td>
                      <td>{r.created_at ? new Date(r.created_at).toLocaleString() : "-"}</td>
                      <td>
                        <Button size="sm" variant="warning" className="me-2" onClick={() => { setEditing(r); setShowModal(true); }}>Edit</Button>
                        <Button size="sm" variant="danger" onClick={() => handleDelete(r.id)}>Delete</Button>
                      </td>
                    </tr>
                  )) : (
                    <tr><td colSpan="6" className="text-center py-3">No records found</td></tr>
                  )}
                </tbody>
              </Table>

              {/* Pagination */}
              <div className="d-flex justify-content-between align-items-center">
                <div>Showing {slice.length} of {filtered.length} records</div>
                <Pagination>
                  <Pagination.First onClick={() => setPage(1)} disabled={page === 1} />
                  <Pagination.Prev onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} />
                  {/* show up to 5 page items */}
                  {Array.from({ length: totalPages }).map((_, i) => {
                    const p = i + 1;
                    if (totalPages > 7) {
                      // show sliding window
                      if (p !== 1 && p !== totalPages && Math.abs(p - page) > 2) {
                        if (p === 2 && page > 4) return <Pagination.Ellipsis key={"e1"} disabled />;
                        if (p === totalPages - 1 && page < totalPages - 3) return <Pagination.Ellipsis key={"e2"} disabled />;
                        return null;
                      }
                    }
                    return <Pagination.Item key={p} active={p === page} onClick={() => setPage(p)}>{p}</Pagination.Item>;
                  })}
                  <Pagination.Next onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} />
                  <Pagination.Last onClick={() => setPage(totalPages)} disabled={page === totalPages} />
                </Pagination>
              </div>
            </>
          )}
        </Card.Body>
      </Card>

      <SubmissionForm show={showModal} onClose={() => { setShowModal(false); setEditing(null); }} onSave={handleSave} initial={editing} />
    </Container>
  );
}
