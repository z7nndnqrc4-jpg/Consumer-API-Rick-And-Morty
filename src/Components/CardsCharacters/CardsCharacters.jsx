import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import Box from '@mui/material/Box';
import '../CardInfo/CardInfo.css';

const CardCharacter = ({ name, image, gender, status, species }) => {
  const isLongName = name.length > 20;

  return (
    <Card sx={{ maxWidth: 345, display: "flex", flexDirection: "column" }}>
      <CardActionArea sx={{ overflow: "hidden", width: "100%" }}>
        <CardMedia
          component="img"
          image={image}
          alt={name}
          sx={{ objectFit: "cover", height: "270px", width: "100%" }}
        />
        <CardContent sx={{ backgroundColor: "#f5f5f5", padding: 2 }}>
          <Box
            sx={{
              overflow: "hidden",
              width: "100%",
              height: 40,
              position: "relative",
              display: "flex",
              alignItems: "center",
              px: 1,
              ...(isLongName && {
                maskImage:
                  "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)"
              })
            }}
          >
            {isLongName ? (
              <Box
                sx={{
                  position: "absolute",
                  display: "flex",
                  alignItems: "center",
                  whiteSpace: "nowrap",
                  // top: 0,
                  // left: 0,
                  height: "100%",
                  animation: "appleMusicScroll 15s ease-in-out infinite",
                  "@keyframes appleMusicScroll": {
                    "0%": { transform: "translateX(0)" },
                    "15%": { transform: "translateX(0)" },
                    "85%": { transform: "translateX(-50%)" },
                    "100%": { transform: "translateX(-50%)" }
                  }
                }}
              >
                <Typography variant="h5" sx={{ whiteSpace: "nowrap", paddingLeft: 0.54 }}>
                  {name}
                </Typography>
                <Box sx={{ minWidth: "80px" }} />
                <Typography variant="h5" sx={{ whiteSpace: "nowrap", paddingLeft: 0.54 }}>
                  {name}
                </Typography>
                <Box sx={{ minWidth: "80px" }} />
              </Box>
            ) : (
              <Typography
                variant="h5"
                sx={{
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis"
                }}
              >
                {name}
              </Typography>
            )}
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {status === "Alive" && <span className="footer__status-Alive" />}
            {status === "Dead" && <span className="footer__status-Dead" />}
            {status === "unknown" && <span className="footer__status-Unknown" />}

            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {status} | {species} | {gender}
            </Typography>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default CardCharacter;