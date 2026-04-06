import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button
} from "@mui/material";

import { getIdentities } from "../services/api";
import Loader from "../components/Loader";

function Identities() {
  const [identities, setIdentities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadIdentities = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await getIdentities();
      setIdentities(res.data || []);
    } catch (err) {
      setError("Unable to load identities. Please ensure the backend is running.");
      console.error("Identities load error:", err);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadIdentities();
  }, []);

  return (
    <Container>
      <Typography variant="h4" mt={5} mb={2}>
        Registered Identities
      </Typography>
      <Button variant="contained" onClick={loadIdentities} sx={{ mb: 2 }}>
        Refresh
      </Button>
      {loading && <Loader />}
      {error && <Typography color="error">{error}</Typography>}
      {!loading && !error && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Document</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {identities.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} align="center">
                    No identities found.
                  </TableCell>
                </TableRow>
              ) : (
                identities.map((identity) => (
                  <TableRow key={identity.id}>
                    <TableCell>{identity.id}</TableCell>
                    <TableCell>{identity.name}</TableCell>
                    <TableCell>{identity.email}</TableCell>
                    <TableCell>{identity.documentNumber}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
}

export default Identities;
