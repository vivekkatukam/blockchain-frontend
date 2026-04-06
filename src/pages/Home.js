import { Container, Typography, List, ListItem, ListItemText } from "@mui/material";

function Home() {
  return (
    <Container>
      <Typography variant="h4" mt={5}>
        Blockchain Identity System
      </Typography>

      <Typography mt={2}>
        Secure • Decentralized • Tamper-proof
      </Typography>

      <Typography variant="h6" mt={4}>
        New simple features:
      </Typography>
      <List>
        <ListItem>
          <ListItemText primary="Register a new identity with name, email, and document number." />
        </ListItem>
        <ListItem>
          <ListItemText primary="Verify identity status by ID." />
        </ListItem>
        <ListItem>
          <ListItemText primary="Browse the blockchain ledger." />
        </ListItem>
        <ListItem>
          <ListItemText primary="View all registered identities." />
        </ListItem>
      </List>
    </Container>
  );
}

export default Home;