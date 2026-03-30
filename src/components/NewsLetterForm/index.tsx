import { useState } from "react";
import { subscribe } from "../../api/emailSubscribe";
import { Button, TextField, Typography } from "@mui/material";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      await subscribe(email);
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <TextField
            id="outlined-basic"
            label="Type your email..."
            variant="standard"
            type="email"
            value={email}
            size="small"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
          <Button variant="text" type="submit" sx={{ color: "#ff5308" }}>
            Submit
          </Button>
        </div>
        {status === "success" && (
          <Typography
            variant="body2"
            sx={{ color: "text.secondary", textDecoration: "none" }}
          >
            Subscribed!
          </Typography>
        )}
        {status === "error" && (
          <Typography
            variant="body2"
            sx={{ color: "text.secondary", textDecoration: "none" }}
          >
            Something went wrong
          </Typography>
        )}
      </form>
    </>
  );
}
