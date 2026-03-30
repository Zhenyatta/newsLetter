import { useEffect, useState } from "react";
import Grid from "@mui/material/Grid";
import { Skeleton, Stack, Typography } from "@mui/material";

// import NewsletterForm from "../NewsLetterForm";
import Footer from "../Footer";
import Article from "../Article";
import RecentArticle from "../RecentArticle";

import "./style.css";

export interface ArticleDTO {
  title: string;
  subject: string;
  image: string;
  long_archive_url: string;
  id: number;
}

const Main = () => {
  const [compaings, setCompaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchCampaigns = async () => {
    const res = await fetch("https://newsletterbe.onrender.com/api/campaigns");

    if (!res.ok) {
      throw new Error("Failed to fetch campaigns");
    }

    return res.json();
  };

  useEffect(() => {
    const fetchData = async () => {
      const data = await fetchCampaigns();
      setCompaigns(data);
      setLoading(false);
    };

    fetchData();
  }, []);

  return (
    <>
      <div style={{ maxWidth: "1248px", margin: "0 auto" }}>
        <Stack spacing={5}>
          <header>
            <Typography variant="h1">Haykuhi Grigoryan Newsletter</Typography>
          </header>
          <div className="">
            {compaings?.[0] && <RecentArticle article={compaings?.[0]} />}
            {loading && (
              <>
                <Skeleton variant="rectangular" width={1248} height={400} />
              </>
            )}
          </div>
          <Typography variant="h3">Articles</Typography>
          <Grid
            container
            spacing={{ xs: 2, md: 3 }}
            columns={{ xs: 4, sm: 8, md: 12 }}
          >
            {loading &&
              Array.from({ length: 3 }).map((_, i) => (
                <Grid key={i} size={{ xs: 2, sm: 4, md: 4 }}>
                  <Skeleton variant="rectangular" width={345} height={340} />
                </Grid>
              ))}
            {!!compaings.length &&
              compaings.map((article: ArticleDTO) => (
                <Grid key={article.id} size={{ xs: 2, sm: 4, md: 4 }}>
                  <Article article={article} />
                </Grid>
              ))}
          </Grid>
          <Footer />
        </Stack>
      </div>
    </>
  );
};

export default Main;
