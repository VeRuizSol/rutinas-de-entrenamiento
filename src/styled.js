import styled from "styled-components";

export const Row = styled.div`

display:grid;
grid-template-columns:repeat(3, 1fr); /*Muestra 3 imagenes en fila*/
max-width:1200px;
margin:auto;
img{
    width:100%;
    height:150px;
    transition: transfrom 0.3s; /* Añade una animación suave*/
    cursor: pointer;
}

img:hover{
    transform:scale(1.1); /*Aumenta el tamaño de la miniatura*/
}

`;

export const ImagenSeleccionada=styled.div`
display:flex;
flex-direction:column;
justify-content:center;
align-items:center;
margin-top:20px;


img{
    width:50%;
    border:3px solid blue;
    border-radius: 10px;
}

.info-descripcion h3{
    font-size:16px;
    margin: 5px 0;
}

.info-descripcion p{
    font-size:10px;
    margin: 3px 0;
}

`;