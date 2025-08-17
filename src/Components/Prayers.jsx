import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

// eslint-disable-next-line react/prop-types
export default function Prayers({name , prayerImg , time}) {
    return (
        <Card sx={{ maxWidth: 345 }}>
            <CardMedia
                sx={{ height: 140 }}
                image={prayerImg}
                title="prayers"
            />
            <CardContent>
                <h2>
                    {name}
                </h2>
                <Typography variant="h2" sx={{ color: 'text.secondary' }}>
                    {time}
                </Typography>
            </CardContent>
        </Card>
    );
}
