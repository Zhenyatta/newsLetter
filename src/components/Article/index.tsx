import React from "react";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';

interface IPropsArticle {
    article:{title: string,
    subject: string,
    image: string,
    long_archive_url: string,
    id: number},
}

const Article: React.FC<IPropsArticle> = ({article}) => {
  return (
    <Card sx={{ maxWidth: 345 }} onClick={() => {window.open(article.long_archive_url, "_blank")}}>
           <CardActionArea>
            <CardMedia
            component="img"
            height="140"
            image={article.image}
            alt="article image"
            />
            <CardContent>
            <Typography gutterBottom variant="h5" component="div">
                {article.title || "How I built a new composite qualitative metric - The Lovable Score"}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', textDecoration: "none" }}>
                {article.subject || "Why did no one tell me this was a thing??"}
            </Typography>
            <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 12, textDecoration: "none" }}>
                September 14, 2016
            </Typography>
            <Typography gutterBottom sx={{ color: '#ff5308', fontSize: 12, textDecoration: "none" }}>
                Haykuhi Grigoryan
            </Typography>
            </CardContent>
        </CardActionArea>
    </Card>
  );
}

export default Article;
