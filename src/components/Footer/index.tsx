import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Divider from "@mui/material/Divider";
// import PhoneIcon from "@mui/icons-material/Phone";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import YouTubeIcon from "@mui/icons-material/YouTube";
import NewsletterForm from "../NewsLetterForm";

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.17 8.17 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
  </svg>
);

const socials = [
  {
    icon: <FacebookIcon fontSize="small" />,
    href: "https://facebook.com",
    label: "Facebook",
  },
  {
    icon: <InstagramIcon fontSize="small" />,
    href: "https://instagram.com",
    label: "Instagram",
  },
  {
    icon: <LinkedInIcon fontSize="small" />,
    href: "https://linkedin.com",
    label: "LinkedIn",
  },
  {
    icon: <YouTubeIcon fontSize="small" />,
    href: "https://youtube.com",
    label: "YouTube",
  },
  {
    icon: <TikTokIcon />,
    href: "https://tiktok.com/@yourhandle",
    label: "TikTok",
  },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        color: "grey.300",
        px: 3,
        py: 1.5,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 1,
      }}
    >
      {/* Brand / Copyright */}
      <Typography variant="body2" sx={{ color: "#ff5308" }}>
        © {new Date().getFullYear()} Haykuhi Grigoryan Newsletter
      </Typography>

      {/* Social Icons */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
        {socials.map(({ icon, href, label }) => (
          <IconButton
            key={label}
            component="a"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            size="small"
            sx={{ color: "#ff5308", "&:hover": { color: "#9c2f00" } }}
          >
            {icon}
          </IconButton>
        ))}

        <Divider
          orientation="vertical"
          flexItem
          sx={{ mx: 1, borderColor: "grey.700" }}
        />
        <NewsletterForm />
        {/* Phone */}
        {/* <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
          <PhoneIcon sx={{ fontSize: 16, color: "grey.400" }} />
          <Typography
            component="a"
            href="tel:+11234567890"
            variant="body2"
            sx={{
              color: "grey.400",
              textDecoration: "none",
              "&:hover": { color: "white" },
            }}
          >
            +1 (123) 456-7890
          </Typography>
        </Box> */}
      </Box>
    </Box>
  );
}
