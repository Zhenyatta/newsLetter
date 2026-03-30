import Typography from "@mui/material/Typography";
import React from "react";

import "./styles.css"

interface IPropsArticle {
    article:{title: string,
    subject: string,
    image: string,
    long_archive_url: string,
    id: number},
}

const RecentArticle: React.FC<IPropsArticle> = ({article}) => {
    return (
        <div className="recentArticle" style={{backgroundImage: `URL(${article.image})`, cursor: "pointer"}} onClick={() => {window.open(article.long_archive_url, "_blank")}}>
            <div className="recentArticle-gradient">
                <div className="recentArticle-container">
                <Typography gutterBottom variant="h2" component="div" sx={{color: "white", fontWeight: "700", fontSize: 30}}>
                    {article.title || "How I built a new composite qualitative metric - The Lovable Score"}
                </Typography>
                <Typography variant="body2" sx={{ color: 'white', textDecoration: "none", fontSize: 13 }}>
                    {article.subject || "Why did no one tell me this was a thing??"}
                </Typography>
                <div>
                <Typography variant="body2" sx={{ color: 'white', textDecoration: "none", fontSize: 11, fontWeight: 500, textTransform: "uppercase" }}>
                    read the latest
                </Typography>             
                </div> 
                </div>
            </div>
        </div>
    )
};

export default RecentArticle;
