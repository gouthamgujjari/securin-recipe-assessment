import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@material-ui/core';
import Rating from 'react-rating-stars-component';

const RecipeTable = ({ recipes, onRowClick }) => {
  const truncateTitle = (title, maxLength = 35) => {
    if (title.length <= maxLength) return title;
    return title.substring(0, maxLength) + '...';
  };

  return (
    <TableContainer component={Paper} style={{ margin: '20px auto', maxWidth: '95vw', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
      <Table aria-label="recipe table">
        <TableHead style={{ backgroundColor: '#f5f5f5' }}>
          <TableRow>
            <TableCell><b>Title</b></TableCell>
            <TableCell><b>Cuisine</b></TableCell>
            <TableCell><b>Rating</b></TableCell>
            <TableCell><b>Total Time (min)</b></TableCell>
            <TableCell><b>Serves</b></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {recipes.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} align="center">No recipes found.</TableCell>
            </TableRow>
          ) : (
            recipes.map((recipe) => (
              <TableRow key={recipe.id} hover onClick={() => onRowClick(recipe)} style={{ cursor: 'pointer' }}>
                <TableCell>{truncateTitle(recipe.title)}</TableCell>
                <TableCell>{recipe.cuisine}</TableCell>
                <TableCell>
                  {recipe.rating != null && (
                    <Rating count={5} value={recipe.rating} size={20} isHalf={true} edit={false} activeColor="#ffd700" />
                  )}
                </TableCell>
                <TableCell>{recipe.total_time}</TableCell>
                <TableCell>{recipe.serves}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default RecipeTable;