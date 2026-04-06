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

import { getChain } from "../services/api";
import Loader from "../components/Loader";

function Chain() {
  const [blocks, setBlocks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadChain = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await getChain();
      setBlocks(res.data || []);
    } catch (err) {
      setError("Unable to load blockchain data. Please ensure the backend is running.");
      console.error("Chain load error:", err);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadChain();
  }, []);

  return (
    <Container>
      <Typography variant="h4" mt={5} mb={2}>
        Blockchain Ledger
      </Typography>
      <Button variant="contained" onClick={loadChain} sx={{ mb: 2 }}>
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
                <TableCell>Timestamp</TableCell>
                <TableCell>Block Data</TableCell>
                <TableCell>Previous Hash</TableCell>
                <TableCell>Hash</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {blocks.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No blocks found.
                  </TableCell>
                </TableRow>
              ) : (
                blocks.map((block) => (
                  <TableRow key={block.id}>
                    <TableCell>{block.id}</TableCell>
                    <TableCell>{new Date(block.timestamp).toLocaleString()}</TableCell>
                    <TableCell>{block.data}</TableCell>
                    <TableCell>{block.previousHash}</TableCell>
                    <TableCell>{block.hash}</TableCell>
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

export default Chain;
