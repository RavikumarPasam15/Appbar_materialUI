import React, { useEffect, useState } from "react";
import { styled } from "@mui/material/styles";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Collapse from "@mui/material/Collapse";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { red } from "@mui/material/colors";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShareIcon from "@mui/icons-material/Share";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Grid from "@mui/material/Grid";
import "./ProductCard.css";

const ExpandMore = styled((props) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme }) => ({
  marginLeft: "auto",
  transition: theme.transitions.create("transform", {
    duration: theme.transitions.duration.shortest,
  }),
  variants: [
    {
      props: ({ expand }) => !expand,
      style: {
        transform: "rotate(0deg)",
      },
    },
    {
      props: ({ expand }) => !!expand,
      style: {
        transform: "rotate(180deg)",
      },
    },
  ],
}));

export default function ProductCards() {
  const [expanded, setExpanded] = useState(null);
  const [products, setProducts] = useState([]);
  const [favorites, setFavorites] = useState({}); 

  const handleExpandClick = (id) => {

    setExpanded(expanded === id ? null : id);
  };


  const toggleFavorite = (id) => {
    setFavorites((prev) => (
      {
      ...prev,
      [id]: !prev[id], 
    }));
  };

  useEffect(() =>
     {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  return (
    <Grid container spacing={2} sx={{ padding: 2 }}>
      {products.map((product) =>
       (
    <Grid item xs={12} sm={6} md={4} key={product.id}>
          <Card className="product-card">
      <CardHeader
              avatar={
                <Avatar sx={{ bgcolor: red[500] }} aria-label="recipe">
           {product.title.charAt(0)}
                </Avatar>
              }
              action={
                <IconButton aria-label="settings">
           <MoreVertIcon />
                </IconButton>
              }
     title={<span className="product-title">{product.title}</span>}

              subheader={<span className="product-price">${product.price}</span>}
            />
            <CardMedia component="img" image={product.image} alt={product.title} /> 

               <CardContent>
              <Typography
            variant="body2"
        sx={{ color: "text.secondary" }}
                noWrap
            >
                {product.description}
      </Typography>

            </CardContent>
    
          <CardActions disableSpacing>
              <IconButton

                aria-label="add to favorites"
                onClick={() => toggleFavorite(product.id)}
              >
                <FavoriteIcon
                  style={{
       color: favorites[product.id] ? "blue" : "inherit",
                    transition: "color 0.3s ease",
                  }}
                />
              </IconButton>
        <IconButton aria-label="share">
      <ShareIcon />
              </IconButton>
           <ExpandMore
                expand={expanded === product.id}
       onClick={() => handleExpandClick(product.id)}
                aria-expanded={expanded === product.id}
     aria-label="show more"
              >
                <ExpandMoreIcon />
         </ExpandMore>
      </CardActions>
  <Collapse in={expanded === product.id} timeout="auto" unmountOnExit>
              <CardContent>
    <Typography>{product.description}</Typography>
       </CardContent>
            </Collapse>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
