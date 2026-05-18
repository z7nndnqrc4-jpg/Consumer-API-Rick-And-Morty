import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import './CardInfo.css';

const CardInfo = ({ name, image, gender, species, status, origin, location, firstEpisode, lastEpisode }) => {
    return (
        <Card
            sx={{
                width: "90%",
                minHeight: 400,

                display: "flex",
                alignItems: "center",
                justifyContent: "center",

                margin: "auto",
                marginTop: 8,

                padding: 4,
                gap: 5,

                borderRadius: 5,
                boxShadow: 4
            }}
        >

            <CardMedia
                component="img"
                image={image}
                alt={name}
                sx={{
                    width: 260,
                    height: 260,

                    borderRadius: "50%",

                    objectFit: "cover",

                    border: "5px solid #e0e0e0",

                    flexShrink: 0
                }}
            />

            <CardContent sx={{ flex: 1 }}>

                <Typography
                    variant="h3"
                    sx={{
                        fontWeight: "bold",
                        marginBottom: 3
                    }}
                >
                    {name}
                </Typography>

                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        marginBottom: 3
                    }}
                >
                    {status === "Alive" && <span className="footer__status-Alive" />}
                    {status === "Dead" && <span className="footer__status-Dead" />}
                    {status === "unknown" && <span className="footer__status-Unknown" />}

                    <Typography variant="h6" sx={{color: 'text.secondary'}}>
                        {status} | {species}
                    </Typography>
                </Box>

                {/* <Typography variant="h5" sx={{ marginBottom: 2 }}>
                    Species: {species}
                </Typography> */}

                <Typography variant="h3">
                    {gender === "Female" ? "♀︎" : gender === "Male" ? "♂︎" : "⚧"} 
                    <Typography variant="h6" sx={{ display: "inline", marginLeft: 2 }}>
                        {gender}
                    </Typography>
                </Typography>

                <Typography variant="h5" sx={{ marginTop: 2, marginBottom: 2 }}>
                    Origin: {origin?.name}
                </Typography>

                <Typography variant="h5" sx={{ marginTop: 2, marginBottom: 2 }}>
                    Location: {location?.name}
                </Typography>

                <Typography variant="h6" sx={{ marginTop: 2, marginBottom: 2 }}>
                    First seen in: {firstEpisode}
                </Typography>

                <Typography variant="h6">
                    Last Episode: {lastEpisode}
                </Typography>

            </CardContent>
        </Card>
    );
}

export default CardInfo;