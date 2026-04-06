import { useState } from "react";
import { TextField, Button, Container, Typography } from "@mui/material";

import { verifyIdentity } from "../services/api";
import Loader from "../components/Loader";

function Verify() {
  const [id, setId] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!id) {
      setResult("Please enter an identity ID to verify.");
      return;
    }

    setLoading(true);

    try {
      const res = await verifyIdentity(id);
      setResult(res.data);
    } catch (error) {
      console.error("Verify error:", error);
      const message = error?.response?.data || error?.message || "Error verifying identity. Please make sure the backend is running.";
      setResult(message);
    }

    setLoading(false);
  };

  return (
    <Container>
      <h2>Verify Identity</h2>

      <TextField
        label="Identity ID"
        name="id"
        value={id}
        fullWidth
        margin="normal"
        onChange={(e) => setId(e.target.value)}
      />

      <Button variant="contained" onClick={handleVerify}>
        Verify
      </Button>

      {loading && <Loader />}
      <Typography mt={2}>{result}</Typography>
    </Container>
  );
}

export default Verify;